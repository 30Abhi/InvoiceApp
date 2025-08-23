import React, { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";

type RequestItem = {
	_id: string;
	title: string;
	date: string;
	currency: string;
	amount: number;
	description?: string;
	receiptUrl: string;
	status: "pending" | "approved" | "rejected";
	createdByClerkId: string;
};

export default function ApprovalPage() {
	const { getToken } = useAuth();
	const [requests, setRequests] = useState<RequestItem[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [actionBusyId, setActionBusyId] = useState<string | null>(null);

	const apiBaseUrl = useMemo(() => {
		console.log("API Base URL:", (import.meta as any).env);
		return (import.meta as any).env?.VITE_API_URL  ;

	}, []);

	const getAuthHeader = useCallback(async () => {
		let token: string | null = null;
		try {
			token = await getToken({ template: "test" });
			if (!token) token = await getToken();
		} catch {
			token = await getToken();
		}
		return { Authorization: `Bearer ${token}` } as const;
	}, [getToken]);

	const fetchPending = useCallback(async () => {
		setLoading(true);
		setError(null);
		try {
			const headers = await getAuthHeader();
			const res = await axios.get<RequestItem[]>(
				`${apiBaseUrl}/api/requests/pendingRequest`,
				{ headers }
			);
			setRequests(Array.isArray(res.data) ? res.data : []);
		} catch (e: any) {
			setError(e?.response?.data?.message || e?.message || "Failed to load pending requests");
		} finally {
			setLoading(false);
		}
	}, [apiBaseUrl, getAuthHeader]);

	useEffect(() => {
		fetchPending();
	}, [fetchPending]);

	const takeAction = async (invoiceId: string, newstatus: "approved" | "rejected") => {
		setActionBusyId(invoiceId);
		setError(null);
		try {
			const headers = await getAuthHeader();
			await axios.put(
				`${apiBaseUrl}/api/requests/updateRequest`,
				{ invoiceId, newstatus },
				{ headers }
			);
			await fetchPending();
		} catch (e: any) {
			setError(e?.response?.data?.message || e?.message || "Failed to update request");
		} finally {
			setActionBusyId(null);
		}
	};

	return (
		<div style={{ maxWidth: 900, margin: "0 auto", textAlign: "left" }}>
			<h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16 }}>Pending Requests</h1>
			{error && <div style={{ color: "#b00020", marginBottom: 12 }}>{error}</div>}
			{loading ? (
				<div>Loading...</div>
			) : requests.length === 0 ? (
				<div>No pending requests.</div>
			) : (
				<div style={{ display: "grid", gap: 12 }}>
					{requests.map((req) => (
						<div key={req._id} style={{ padding: 12, border: "1px solid #e5e5e5", borderRadius: 8 }}>
							<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
								<strong>{req.title}</strong>
								<span style={{ color: "#666" }}>{req.currency} {req.amount} • {req.date}</span>
							</div>
							{req.description && (
								<div style={{ marginTop: 6 }}>{req.description}</div>
							)}
							<div style={{ marginTop: 8 }}>
								<a href={req.receiptUrl} target="_blank" rel="noreferrer">View receipt</a>
							</div>
							<div style={{ marginTop: 10, display: "flex", gap: 8 }}>
								<button
									disabled={actionBusyId === req._id}
									onClick={() => takeAction(req._id, "approved")}
									style={{ padding: "8px 12px", borderRadius: 6, border: "1px solid #16a34a", background: "#16a34a", color: "#fff" }}
								>
									{actionBusyId === req._id ? "..." : "Approve"}
								</button>
								<button
									disabled={actionBusyId === req._id}
									onClick={() => takeAction(req._id, "rejected")}
									style={{ padding: "8px 12px", borderRadius: 6, border: "1px solid #dc2626", background: "#dc2626", color: "#fff" }}
								>
									{actionBusyId === req._id ? "..." : "Reject"}
								</button>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
}
