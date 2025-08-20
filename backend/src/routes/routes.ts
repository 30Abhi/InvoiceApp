import { Router } from "express";
import { getAuth, requireAuth } from "@clerk/express"; // New import
import { requireRole } from "../middleware/auth";
import upload from "../utils/handleuploads";
import { createRequest, getAllRequests, getApprovedRequests, getmyRequest, getPendingRequests, getRejectedRequests, updateRequest } from "../controllers/request.controller";

const route = Router();

route.post("/test", async (req, res) => {
  try {
    res.json({ message: "test reached success "});
  } catch (error) {
    res.status(500).json({ error: "Failed to create request" });
  }
});

route.post("/createRequest", requireAuth(),requireRole("employee"), upload.single('file'),createRequest);


route.get("/myRequest", requireAuth(),requireRole("employee"),getmyRequest);

route.put("/updateRequest", requireAuth(),requireRole("manager"),updateRequest);

route.get("/pendingRequest", requireAuth(), requireRole("manager"), getPendingRequests);
route.get("/allRequest", requireAuth(), requireRole("manager"), getAllRequests);
route.get("/approvedRequest", requireAuth(), requireRole("manager"), getApprovedRequests);
route.get("/rejectedRequest", requireAuth(), requireRole("manager"), getRejectedRequests);

export default route;