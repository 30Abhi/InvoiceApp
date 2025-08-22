import { IRequest } from '../Scehma/Request';
import RequestModel from '../Scehma/Request';


export const createRequestService = async (
  amount: number,
  currency: string,
  description: string,
  date: string,
  title: string,
  receiptUrl: string,
  userId: string
): Promise<IRequest> => {
  try {
    //new request document 
    const newRequest =await new RequestModel({
      title,
      date,
      currency,
      amount,
      description,
      receiptUrl,
      createdByClerkId: userId,
      // 'status' default to 'pending' 
    });

    // Save the new document to the database
    const result = await newRequest.save();
    console.log("result of create service -->",result);
    return result;
  } catch (error) {
    console.error("Database error in createRequestService:", error);
    // Re-throw the error to be caught by the controller's catch block
    throw new Error("Error while saving the request to the database.");
  }
};