"use client";
import { deepCopy } from "@/lib/utils/deepCopy";
import mockSoulJson from "@/lib/data/test/mock_soul.json";

export const mockSoul = () => deepCopy(mockSoulJson);
