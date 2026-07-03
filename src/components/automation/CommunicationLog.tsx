import { MessageSquare, Mail, Smartphone, CheckCircle2, XCircle } from "lucide-react";
import { StampChip } from "../ui-bits";

const mockLogs = [
  { id: 1, lead: "Rahul Sharma", channel: "whatsapp", template: "Brochure Share", status: "Delivered", time: "10:45 AM" },
  { id: 2, lead: "Priya Menon", channel: "email", template: "Follow-up", status: "Opened", time: "09:30 AM" },
  { id: 3, lead: "Anil Kapoor", channel: "whatsapp", template: "Site Visit Confirm", status: "Failed", time: "Yesterday" },
  { id: 4, lead: "Meera Iyer", channel: "sms", template: "Welcome SMS", status: "Delivered", time: "Yesterday" },
];

export function CommunicationLog() {
  return (
    <div className="tag-card overflow-hidden">
      <div className="border-b border-border px-5 py-4 flex items-center justify-between">
        <h3 className="font-display text-lg text-primary">Communication Log</h3>
        <select className="h-8 rounded-md border border-input bg-background px-2 text-xs outline-none">
          <option>All Channels</option>
          <option>WhatsApp Only</option>
          <option>Email Only</option>
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-secondary/50 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-5 py-3 font-semibold">Lead</th>
              <th className="px-5 py-3 font-semibold">Channel</th>
              <th className="px-5 py-3 font-semibold">Template / Message</th>
              <th className="px-5 py-3 font-semibold">Time</th>
              <th className="px-5 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {mockLogs.map(log => (
              <tr key={log.id} className="hover:bg-secondary/30 transition-colors">
                <td className="px-5 py-3 font-medium">{log.lead}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    {log.channel === "whatsapp" && <MessageSquare className="h-4 w-4 text-whatsapp" />}
                    {log.channel === "email" && <Mail className="h-4 w-4" />}
                    {log.channel === "sms" && <Smartphone className="h-4 w-4" />}
                    <span className="capitalize text-xs">{log.channel}</span>
                  </div>
                </td>
                <td className="px-5 py-3">{log.template}</td>
                <td className="px-5 py-3 text-xs text-muted-foreground">{log.time}</td>
                <td className="px-5 py-3">
                  {log.status === "Failed" ? (
                     <div className="flex items-center gap-1.5 text-destructive text-xs font-semibold">
                       <XCircle className="h-3.5 w-3.5" /> Failed
                     </div>
                  ) : (
                    <StampChip tone={log.status === "Opened" ? "success" : "muted"}>{log.status}</StampChip>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
