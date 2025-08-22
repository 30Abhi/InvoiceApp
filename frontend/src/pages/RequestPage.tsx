import React, { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useAuth, useUser } from "@clerk/clerk-react";

type RequestItem = {
	_id: string;
	title: string;
	date: string;
	currency: string;
	amount: number;
	description?: string;
	receiptUrl: string;
	status: "pending" | "approved" | "rejected";
	createdAt?: string;
};

export default function RequestPage() {
	const { getToken } = useAuth();
	const { user } = useUser();
	const [title, setTitle] = useState("");
	const [date, setDate] = useState("");
	const [currency, setCurrency] = useState("");
	const [amount, setAmount] = useState<number | "">("");
	const [description, setDescription] = useState("");
	const [file, setFile] = useState<File | null>(null);
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [success, setSuccess] = useState<string | null>(null);
	const [myRequests, setMyRequests] = useState<RequestItem[]>([]);
	const [loadingList, setLoadingList] = useState(false);

	const apiBaseUrl = useMemo(() => {
		return (import.meta as any).env?.Backend_URL ?? "http://localhost:4000";
	}, []);

	const getAuthHeader = useCallback(async () => {
		// Attempt to use a template based on role if available; fallback to default
		const role = (user?.publicMetadata as any)?.role as string | undefined;
		const token = await getToken({ template: "test" });
		
		return { Authorization: `Bearer ${token}` } as const;
	}, [getToken, user]);

	const fetchMyRequests = useCallback(async () => {
		setLoadingList(true);
		setError(null);
		try {
			const headers = await getAuthHeader();
			const res = await axios.get<{ result: RequestItem[] }>(
				`${apiBaseUrl}/api/requests/myRequest`,
				{ headers }
			);
      console.log("Fetched requests:", res.data);
			setMyRequests(res.data.result ?? []);
		} catch (e: any) {
			setError(e?.response?.data?.message || e?.message || "Failed to load your requests");
		} finally {
			setLoadingList(false);
		}
	}, [apiBaseUrl, getAuthHeader]);

	useEffect(() => {
		fetchMyRequests();
	}, [fetchMyRequests]);

	const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const f = e.target.files?.[0] ?? null;
		if (!f) {
			setFile(null);
			return;
		}
		const allowed = ["image/jpeg", "image/jpg", "image/png", "application/pdf"];
		if (!allowed.includes(f.type)) {
			setError("Only JPG, JPEG, PNG, or PDF files are allowed");
			setFile(null);
			return;
		}
		setError(null);
		setFile(f);
	};

	const resetForm = () => {
		setTitle("");
		setDate("");
		setCurrency("");
		setAmount("");
		setDescription("");
		setFile(null);
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setSubmitting(true);
		setError(null);
		setSuccess(null);
		try {
			if (!file) throw new Error("Please upload a receipt (JPG, JPEG, PNG, or PDF)");
			if (amount === "") throw new Error("Amount is required");
			const formData = new FormData();
			formData.append("title", title);
			formData.append("date", date);
			formData.append("currency", currency);
			formData.append("amount", String(amount));
			formData.append("description", description);
			formData.append("file", file);
			const headers = await getAuthHeader();
			const res=await axios.post(
				`${apiBaseUrl}/api/requests/createRequest`,
				formData,
				{ headers }
			);
			setSuccess("Request created successfully");
			resetForm();
      if(res){
        await fetchMyRequests();
      }
			
		} catch (e: any) {
			setError(e?.response?.data?.message || e?.message || "Failed to submit request");
		} finally {
			setSubmitting(false);
		}
	};

	return (
		<div style={{ maxWidth: 900, margin: "0 auto", textAlign: "left" }}>
			<h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16 }}>Submit Expense Request</h1>
			<form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
				<label style={{ display: "grid", gap: 6 }}>
					<span>Title</span>
					<input
						required
						type="text"
						value={title}
						onChange={(e) => setTitle(e.target.value)}
						placeholder="e.g., Lunch reimbursement"
						style={{ padding: 8, border: "1px solid #ccc", borderRadius: 6 }}
					/>
				</label>

				<label style={{ display: "grid", gap: 6 }}>
					<span>Date</span>
					<input
						required
						type="date"
						value={date}
						onChange={(e) => setDate(e.target.value)}
						style={{ padding: 8, border: "1px solid #ccc", borderRadius: 6 }}
					/>
				</label>

				<div style={{ display: "grid", gap: 12, gridTemplateColumns: "1fr 1fr" }}>
					<label style={{ display: "grid", gap: 6 }}>
						<span>Currency</span>
						<input
							required
							type="text"
							value={currency}
							onChange={(e) => setCurrency(e.target.value)}
							placeholder="e.g., USD, INR"
							style={{ padding: 8, border: "1px solid #ccc", borderRadius: 6 }}
						/>
					</label>
					<label style={{ display: "grid", gap: 6 }}>
						<span>Amount</span>
						<input
							required
							type="number"
							min="0"
							value={amount}
							onChange={(e) => setAmount(e.target.value === "" ? "" : Number(e.target.value))}
							placeholder="0.00"
							style={{ padding: 8, border: "1px solid #ccc", borderRadius: 6 }}
						/>
					</label>
				</div>

				<label style={{ display: "grid", gap: 6 }}>
					<span>Description</span>
					<textarea
						rows={3}
						value={description}
						onChange={(e) => setDescription(e.target.value)}
						placeholder="Optional details"
						style={{ padding: 8, border: "1px solid #ccc", borderRadius: 6 }}
					/>
				</label>

				<label style={{ display: "grid", gap: 6 }}>
					<span>Receipt (JPG, JPEG, PNG, or PDF)</span>
					<input
						required
						type="file"
						accept=".jpg,.jpeg,.png,.pdf"
						onChange={onFileChange}
					/>
				</label>

				<label style={{ display: "grid", gap: 6 }}>
					<span>User ID</span>
					<input
						type="text"
						value={user?.id ?? ""}
						readOnly
						style={{ padding: 8, border: "1px solid #eee", borderRadius: 6, background: "#f9f9f9" }}
					/>
				</label>

				{error && (
					<div style={{ color: "#b00020" }}>{error}</div>
				)}
				{success && (
					<div style={{ color: "#0a7d12" }}>{success}</div>
				)}

				<button
					type="submit"
					disabled={submitting}
					style={{ padding: "10px 14px", borderRadius: 6, border: "1px solid #333", background: "#111", color: "#fff" }}
				>
					{submitting ? "Submitting..." : "Submit Request"}
				</button>
			</form>

			<hr style={{ margin: "24px 0" }} />
			<h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>My Requests</h2>
			{loadingList ? (
				<div>Loading...</div>
			) : myRequests.length === 0 ? (
				<div>No requests yet.</div>
			) : (
				<div style={{ display: "grid", gap: 12 }}>
					{myRequests.map((req) => (
						<div key={req._id} style={{ padding: 12, border: "1px solid #e5e5e5", borderRadius: 8 }}>
							<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
								<strong>{req.title}</strong>
								<span style={{ padding: "2px 8px", borderRadius: 12, background: req.status === "approved" ? "#dcfce7" : req.status === "rejected" ? "#fee2e2" : "#f3f4f6" }}>
									{req.status}
								</span>
							</div>
							<div style={{ color: "#555", marginTop: 6 }}>
								{req.currency} {req.amount} • {req.date}
							</div>
							{req.description && (
								<div style={{ marginTop: 6 }}>{req.description}</div>
							)}
							<div style={{ marginTop: 8 }}>
								<a href={req.receiptUrl} target="_blank" rel="noreferrer">View receipt</a>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
}
