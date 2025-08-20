import RequestModel, { IRequest } from '../Scehma/Request';


export const updateRequestService = async (
  invoiceId: string,
  newStatus: 'approved' | 'rejected',
  managerId: string
): Promise<IRequest | null> => {
  try {
    const trimmedInvoiceId = invoiceId.trim();
    const result = await RequestModel.findByIdAndUpdate(
      trimmedInvoiceId,
      {
        
        status: newStatus,
        approvedByClerkId: managerId,
      },
      {
        
        new: true,
      }
    ).exec();

    if (!result) {
      console.warn(`No request found with ID: ${invoiceId}`);
    }

    return result;
  } catch (error) {
    console.error("Database error in updateRequestService:", error);
    throw new Error("Error while updating the request in the database.");
  }
};

export const getPendingRequestsService = async (): Promise<IRequest[]> => {
  try {
    const results = await RequestModel.find({ status: 'pending' }).exec();
    return results;
  } catch (error) {
    console.error("Database error in getPendingRequestsService:", error);
    throw new Error("Error while fetching pending requests.");
  }
};

export const getAllRequestsService = async (): Promise<IRequest[]> => {
  try {
    const results = await RequestModel.find({}).exec();
    return results;
  } catch (error) {
    console.error("Database error in getAllRequestsService:", error);
    throw new Error("Error while fetching all requests.");
  }
};


export const getApprovedRequestsService = async (): Promise<IRequest[]> => {
  try {
    const results = await RequestModel.find({ status: 'approved' }).exec();
    return results;
  } catch (error) {
    console.error("Database error in getApprovedRequestsService:", error);
    throw new Error("Error while fetching approved requests.");
  }
};


export const getRejectedRequestsService = async (): Promise<IRequest[]> => {
  try {
    const results = await RequestModel.find({ status: 'rejected' }).exec();
    return results;
  } catch (error) {
    console.error("Database error in getRejectedRequestsService:", error);
    throw new Error("Error while fetching rejected requests.");
  }
};
