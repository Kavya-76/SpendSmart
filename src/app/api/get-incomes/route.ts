import { NextResponse, NextRequest } from "next/server";
import dbConnect from "@/lib/db";
import IncomeModel from "@/models/Income";
import { currentUserId } from "@/lib/auth";
import mongoose from "mongoose";

export const GET = async (req:NextRequest) => {
  await dbConnect();

  // Parse query parameters from the URL
  const { searchParams } = new URL(req.url);
  const fromDate = searchParams.get("fromDate");
  const toDate = searchParams.get("toDate");

  if (!fromDate || !toDate) {
    return NextResponse.json(
      { error: "Missing required date range parameters" },
      { status: 400 }
    );
  }

  try {
    const userId = await currentUserId();

    if (!userId) {
      return NextResponse.json(
        { error: "User not authenticated" },
        { status: 401 }
      );
    }

    // Fetch incomes for the current user
    const incomes = await IncomeModel.find(
      { 
        createdBy: new mongoose.Types.ObjectId(String(userId)),
        createdAt: {
          $gte: new Date(fromDate),
          $lte: new Date(toDate),
        },
      }
  );

    return NextResponse.json(incomes, { status: 200 });
  } catch (error) {
    console.error("Error in get-incomes api", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
};
