"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function IssuesPage() {
  const [issues, setIssues] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");

  useEffect(() => {
    const fetchIssues = async () => {
      const q = query(
        collection(db, "issues"),
        orderBy("createdAt", "desc")
      );
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setIssues(data);
    };

    fetchIssues();
  }, []);

  const filteredIssues = issues.filter(issue => {
    return (
      (statusFilter === "" || issue.status === statusFilter) &&
      (priorityFilter === "" || issue.priority === priorityFilter)
    );
  });

  return (
    <div style={{ padding: 20 }}>
      <h2>All Issues</h2>

      <div>
        <select onChange={e => setStatusFilter(e.target.value)}>
          <option value="">All Status</option>
          <option>Open</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>

        <select onChange={e => setPriorityFilter(e.target.value)}>
          <option value="">All Priority</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </div>

      <ul>
        {filteredIssues.map(issue => (
          <li key={issue.id} style={{ margin: "10px 0" }}>
            <b>{issue.title}</b> <br />
            Status: {issue.status} | Priority: {issue.priority} <br />
            Assigned To: {issue.assignedTo} <br />
            Created By: {issue.createdBy}
          </li>
        ))}
      </ul>
    </div>
  );
}

