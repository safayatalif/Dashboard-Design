const transactions = [
    { id: 1, user: "John Doe", date: "2024-03-01", amount: "$120.00", status: "Completed" },
    { id: 2, user: "Jane Smith", date: "2024-03-02", amount: "$250.00", status: "Pending" },
    { id: 3, user: "Bob Johnson", date: "2024-03-03", amount: "$50.00", status: "Failed" },
    { id: 4, user: "Alice Brown", date: "2024-03-04", amount: "$300.00", status: "Completed" },
    { id: 5, user: "Charlie Wilson", date: "2024-03-05", amount: "$175.00", status: "Completed" },
];

export default function RecentTransactions() {
    return (
        <div className="bg-card border border-border rounded-2xl p-6 h-full">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-white">Recent Transactions</h3>
                <button className="text-sm text-primary hover:text-primary/80 transition-colors">View All</button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-border text-muted text-sm">
                            <th className="pb-4 font-medium pl-2">User</th>
                            <th className="pb-4 font-medium">Date</th>
                            <th className="pb-4 font-medium">Amount</th>
                            <th className="pb-4 font-medium">Status</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {transactions.map((t) => (
                            <tr key={t.id} className="group hover:bg-white/5 transition-colors border-b border-border/50 last:border-0">
                                <td className="py-4 pl-2">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">
                                            {t.user.charAt(0)}
                                        </div>
                                        <span className="text-white font-medium">{t.user}</span>
                                    </div>
                                </td>
                                <td className="py-4 text-muted">{t.date}</td>
                                <td className="py-4 text-white font-medium">{t.amount}</td>
                                <td className="py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${t.status === "Completed" ? "bg-secondary/10 text-secondary" :
                                            t.status === "Pending" ? "bg-yellow-500/10 text-yellow-500" :
                                                "bg-red-500/10 text-red-500"
                                        }`}>
                                        {t.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
