import { Router } from "express";
import { createQuote, getQuotes, getQuoteById, updateQuote, deleteQuote ,analyzeQuote} from "../controllers/quoteController";

const router=Router();
router.post("/quotes",createQuote);
router.get("/quotes",getQuotes);
router.get("/quotes/:id",getQuoteById);
router.patch("/quotes/:id/status",updateQuote);
router.delete("/quotes/:id",deleteQuote);
router.post("/quotes/:id/analyze",analyzeQuote)
export default router;