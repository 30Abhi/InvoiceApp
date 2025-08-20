import RequestModel, { IRequest } from '../Scehma/Request';


export const getmyRequestService = async (
  userId: string
): Promise<IRequest[]> => { 
  try {
        const result = await RequestModel.find({ createdByClerkId: userId }).exec();
    console.log("result of get my request service -->", result);
    return result; 

  } catch (error) {
    console.error("Database error in createRequestService:", error);
    // Re-throw the error to be caught by the controller's catch block
    throw new Error("Error while saving the request to the database.");
  }
};