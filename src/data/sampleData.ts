import { Insight, Transaction } from "../types";

export const transactions: Transaction[] = [
  {
    id: "tx-1",
    title: "Whole Foods",
    category: "Food",
    amount: 42.5,
    date: "Today · 2:40 PM",
    method: "Card",
  },
  {
    id: "tx-2",
    title: "Uber Ride",
    category: "Transport",
    amount: 18.2,
    date: "Yesterday · 9:10 PM",
    method: "UPI",
  },
  {
    id: "tx-3",
    title: "Netflix",
    category: "Entertainment",
    amount: 12.99,
    date: "Mar 21 · 7:00 AM",
    method: "Card",
  },
];

export const insights: Insight[] = [
  {
    id: "insight-1",
    title: "Food spending increased",
    description: "You spent 20% more on food this month compared to last month.",
  },
  {
    id: "insight-2",
    title: "Transport trend",
    description: "Transport costs are down by 12% week over week.",
  },
  {
    id: "insight-3",
    title: "Budget alert",
    description: "You have used 78% of your entertainment budget.",
  },
];
