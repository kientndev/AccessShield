import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    email: v.string(),
    status: v.string(),
  }),
  
  websites: defineTable({
    userId: v.id("users"),
    url: v.string(),
    nickname: v.string(),
  }).index("by_userId", ["userId"]),
  
  audit_reports: defineTable({
    websiteId: v.id("websites"),
    score: v.number(),
    violationsCount: v.number(),
    details: v.any(),
  }).index("by_websiteId", ["websiteId"]),
});
