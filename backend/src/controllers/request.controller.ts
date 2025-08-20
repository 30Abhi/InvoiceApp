import { getAuth } from '@clerk/express';
import { Request, Response } from 'express';
import { createRequestService } from '../service/createRequestService';
import { getmyRequestService } from '../service/getmyRequestService';
import { getAllRequestsService, getApprovedRequestsService, getPendingRequestsService, getRejectedRequestsService, updateRequestService } from '../service/managerRequestService';

export const createRequest = async (req: Request, res: Response) => {
  try {
    const auth=getAuth(req)
    const { amount,currency,description,date,title } = req.body;
    const receiptUrl=req.file?.path
    const userId = auth.userId as string;

    // service to push in DB 
    const result=await createRequestService(amount,currency,description,date,title,receiptUrl,userId);

    res.status(201).json({
      message: "Request created successfully",
      result,
      
    });
    return

  } catch (error) {
    console.error("Error creating request:", error);
    res.status(500).json({ error: "Failed to create request", message: error.message });
  }
};

export const getmyRequest = async (req: Request, res: Response) => {
  try {
    const auth=getAuth(req)
    const userId = auth.userId as string;

    const result=await getmyRequestService(userId);

    res.status(201).json({
      message: "All requests made by user get successfully ",
      result,
    });
    return

  } catch (error) {
    console.error("Error creating request:", error);
    res.status(500).json({ error: "Failed to create request", message: error.message });
  }
};

export const updateRequest = async (req: Request, res: Response) => {
  try {
    const { userId: managerId } = getAuth(req);
    const { invoiceId, newstatus } = req.body; // 'approved' or 'rejected'
    console.log("Invoice id --->",invoiceId)
    if (!invoiceId || !newstatus) {
       res.status(400).json({ error: "invoiceId and newstatus are required." });
       return
    }

    console.log("InvoiceID-->",invoiceId);

    const result = await updateRequestService(invoiceId, newstatus, managerId);

    if (!result) {
       res.status(404).json({ error: "Invoice not found." });
       return
    }

    // ✅ Check the 'newstatus' variable here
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



