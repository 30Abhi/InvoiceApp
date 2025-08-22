import { getAuth } from '@clerk/express';
import { Request, Response } from 'express';
import { createRequestService } from '../service/createRequestService';
import { getmyRequestService } from '../service/getmyRequestService';
import { getAllRequestsService, getApprovedRequestsService, getPendingRequestsService, getRejectedRequestsService, updateRequestService } from '../service/managerRequestService';

export const createRequest = async (req: Request, res: Response): Promise<void> => {
  try {
    const auth = getAuth(req);
    const userId = auth.userId as string | undefined;

    if (!userId) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }

    const { amount, currency, description, date, title } = req.body;
    const receiptUrl = (req.file as any)?.path ?? (req.file as any)?.location ?? null;

    if (!receiptUrl) {
      res.status(400).json({ error: "Receipt file is required" });
      return;
    }
    if (!amount || !currency || !date || !title) {
      res.status(400).json({ error: "Missing required fields" });
      return;
    }

    const result = await createRequestService(
      Number(amount),
      currency,
      description,
      date,
      title,
      receiptUrl,
      userId
    );

    if (!result) {
      res.status(404).json({ error: "Resource not found." });
      return;
    }

    res.status(201).json({
      message: "Request created successfully",
      result,
    });
    return;
  } catch (error: any) {
    console.error("Error creating request:", error);

    // If headers already sent, do not attempt to send another one
    if (res.headersSent) {
      return;
    }

    res.status(500).json({ error: "Failed to create request", message: error?.message ?? "Unknown error" });
    return;
  }
};

// GET MY REQUESTS
export const getMyRequest = async (req: Request, res: Response): Promise<void> => {
  try {
    // Check if headers already sent before proceeding
    if (res.headersSent) {
      return;
    }

    const auth = getAuth(req);
    const userId = auth.userId as string | undefined;

    if (!userId) {
      if (!res.headersSent) {
        res.status(401).json({ message: "Unauthorized" });
      }
      return;
    }

    const result = await getmyRequestService(userId);
    console.log("Fetched My requests--->", result);

    // Check again before sending response
    if (!res.headersSent) {
      res.status(200).json({
        message: "All requests made by user fetched successfully",
        result,
      });
    }
    return;
  } catch (error: any) {
    console.error("Error fetching requests:", error);
    if (!res.headersSent) {
      res.status(500).json({ error: "Failed to fetch requests", message: error?.message ?? "Unknown error" });
    }
    return;
  }
};

export const updateRequest = async (req: Request, res: Response) => {
  try {
    const { userId: managerId } = getAuth(req);
    const { invoiceId, newstatus } = req.body; // 'approved' or 'rejected'
    
    if (!invoiceId || !newstatus) {
       res.status(400).json({ error: "invoiceId and newstatus are required." });
       return
    }

    

    const result = await updateRequestService(invoiceId, newstatus, managerId);
    console.log("updated request  --->",result)
    if (!result) {
       res.status(404).json({ error: "Invoice not found." });
       return
    }

    if (newstatus === 'approved') {
      res.status(200).json({
        message: "Invoice approved successfully",
        result,
      });
    } else {
      res.status(200).json({
        message: "Invoice rejected successfully",
        result,
      });
    }
    return

  } catch (error) {
    console.error("Error updating request:", error);
    res.status(500).json({ error: "Failed to update request", message: error.message });
  }
};


export const getPendingRequests = async (req: Request, res: Response): Promise<void> => {
  try {
    const requests = await getPendingRequestsService();
    res.status(200).json(requests);
  } catch (error) {
    res.status(500).json({ error: "Failed to get pending requests", message: error.message });
  }
};

export const getAllRequests = async (req: Request, res: Response): Promise<void> => {
  try {
    const requests = await getAllRequestsService();
    res.status(200).json(requests);
  } catch (error) {
    res.status(500).json({ error: "Failed to get all requests", message: error.message });
  }
};

export const getApprovedRequests = async (req: Request, res: Response): Promise<void> => {
  try {
    const requests = await getApprovedRequestsService();
    res.status(200).json(requests);
  } catch (error) {
    res.status(500).json({ error: "Failed to get approved requests", message: error.message });
  }
};

export const getRejectedRequests = async (req: Request, res: Response): Promise<void> => {
  try {
    const requests = await getRejectedRequestsService();
    res.status(200).json(requests);
  } catch (error) {
    res.status(500).json({ error: "Failed to get rejected requests", message: error.message });
  }
};



