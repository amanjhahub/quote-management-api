import {Request, Response} from "express";
import prisma from "../prisma";
import { analyzeQuote as analyzeQuoteService } from "../services/analysisService";

export async function createQuote(req:Request, res:Response) {


    if(!req.body.customer || !req.body.project || !req.body.estimatedValue){
      return res.status(400).json({
        message:"Customer,project and estimatedValue are required."
      });
    }
    const quote=await prisma.quoteRequest.create({
      data:{
        customer: req.body.customer,
        project: req.body.project,
        estimatedValue: req.body.estimatedValue
      }
    })

    res.json(quote);
}

export async function getQuotes(req:Request ,res:Response){
   const quotes =await prisma.quoteRequest.findMany();

  res.json(quotes);
} 

export async function getQuoteById(req:Request<{id:string}> ,res:Response){
  const quote= await prisma.quoteRequest.findUnique({
  where: {
    id: req.params.id
  },
  include: {
    analyses:true
  }
});
if(!quote){
    return res.status(404).json({
      message:"Quote not found"
    });

    
  }
    res.json(quote);
}

export async function updateQuote(req:Request<{id:string}>,res:Response){
  const  existingQuote=await prisma.quoteRequest.findUnique({
    where: {
      id:req.params.id
    }
  }); 
  if(!existingQuote){
    return res.status(404).json({
      message:" Quote not found"
    });
  }
  if(!req.body.status){
    return res.status(400).json({
      message: "status is required"
    });
  }
  const allowedStatus = [
  "New",
  "In Review",
  "Needs Info",
  "Completed"
];

if (!allowedStatus.includes(req.body.status)) {
  return res.status(400).json({
    message: "Invalid status. Allowed values are: New, In Review, Needs Info, Completed."
  });
}
  const updatedQuote = await prisma.quoteRequest.update({
    where: {
      id:req.params.id
    },
    data:{
      status:req.body.status
    }
  }) ;
res.json(updatedQuote);
 
}

export async function deleteQuote(req:Request<{id:string}>,res:Response){
const existingQuote=await prisma.quoteRequest.findUnique({
    where: {
     id: req.params.id
    }
  });
  if(!existingQuote){
    return res.status(404).json({
      message: "Quote not found"
    });
  }
  const deletedQuote = await prisma.quoteRequest.delete({
    where:{
      id:req.params.id
    }
  });
  res.json(deletedQuote);
}


export async function analyzeQuote(req: Request<{ id: string }>, res: Response) {

  const quote = await prisma.quoteRequest.findUnique({
    where: {
       id: req.params.id 
      }
  
  

});

  if (!quote) {
    return res.status(404).json({ message: "Quote not found" });
  }

  const analysis = await analyzeQuoteService(quote.id);

  const savedAnalysis = await prisma.analysisResult.create({
  data: {
    quoteId: quote.id,
    risk: analysis.risk,
    confidence: analysis.confidence,
    missingItems: analysis.missing_items.join(", ")
  }
});
  return res.json({
    quote,
    analysis: savedAnalysis
  });
}