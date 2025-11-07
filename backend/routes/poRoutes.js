import express from "express";
import {
  createPO,
  getPOs,
  updatePOStatus,
  receivePO,
  deletePO,
} from "../controllers/purchaseOrderController.js";

const router = express.Router();

router.post("/", createPO);
router.get("/", getPOs);
router.put("/:id/status", updatePOStatus);
router.put("/:id/receive", receivePO);
router.delete("/:id", deletePO);

export default router;