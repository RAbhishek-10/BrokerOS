import { Drawer } from "vaul";
import { Upload, FileText, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { useState } from "react";
import { PrimaryButton, GhostButton } from "../ui-bits";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { mockClient } from "../../lib/mock-client";
import { getRandomGradient } from "../../lib/mock-data";

export function BulkUploadDrawer({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [step, setStep] = useState<1 | 2>(1);
  const [isUploading, setIsUploading] = useState(false);
  const queryClient = useQueryClient();

  // Mock parsed rows
  const parsedRows = [
    { id: 1, project: "Sobha Dream Acres", unit: "D-1401", price: "₹1.85 Cr", bhk: "3 BHK", status: "Valid" },
    { id: 2, project: "Sobha Dream Acres", unit: "D-1402", price: "₹1.90 Cr", bhk: "3 BHK", status: "Valid" },
    { id: 3, project: "Sobha Dream Acres", unit: "D-1403", price: "-", bhk: "2 BHK", status: "Error: Missing Price" },
  ];

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      // Simulate parsing
      setStep(2);
    }
  };

  const handleImport = async () => {
    setIsUploading(true);
    // Simulate API delay
    await new Promise((r) => setTimeout(r, 1500));
    
    // Create mock properties
    for (const row of parsedRows) {
      if (!row.status.includes("Error")) {
        await mockClient.createProperty({
          project: row.project,
          unit: row.unit,
          price: row.price,
          bhk: row.bhk,
          area: "1,500 sqft", // mock
          status: "Available",
          coBroking: false,
          gradient: getRandomGradient()
        });
      }
    }

    queryClient.invalidateQueries({ queryKey: ["properties"] });
    toast.success("Successfully imported 2 properties");
    setIsUploading(false);
    onOpenChange(false);
    setTimeout(() => setStep(1), 500); // reset state after close animation
  };

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange} direction="right">
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm" />
        <Drawer.Content className="fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-md flex-col bg-background shadow-2xl outline-none">
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <Drawer.Title className="font-display text-xl font-semibold text-primary">
              Bulk Upload Properties
            </Drawer.Title>
            <Drawer.Close className="rounded-full p-2 hover:bg-secondary">
              <span className="sr-only">Close</span>✕
            </Drawer.Close>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {step === 1 ? (
              <div className="flex h-64 flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-secondary/30 transition-colors hover:bg-secondary/50">
                <Upload className="mb-4 h-8 w-8 text-muted-foreground" />
                <h3 className="font-semibold">Click or drag CSV/Excel file</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  Download the <a href="#" className="text-primary hover:underline">template file</a>
                </p>
                <input
                  type="file"
                  className="absolute inset-0 cursor-pointer opacity-0"
                  accept=".csv,.xlsx"
                  onChange={handleFileSelect}
                />
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold">Data Preview</h3>
                  <p className="text-xs text-muted-foreground">Review your parsed data before importing.</p>
                </div>
                
                <div className="rounded-md border border-border overflow-hidden">
                  <table className="w-full text-xs">
                    <thead className="bg-secondary/50 text-muted-foreground uppercase tracking-wider text-left">
                      <tr>
                        <th className="p-3 font-semibold">Unit</th>
                        <th className="p-3 font-semibold">Price</th>
                        <th className="p-3 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {parsedRows.map((row) => (
                        <tr key={row.id} className={row.status.includes("Error") ? "bg-destructive/5" : ""}>
                          <td className="p-3 font-medium">{row.unit}</td>
                          <td className="p-3">{row.price}</td>
                          <td className="p-3">
                            {row.status.includes("Error") ? (
                              <span className="flex items-center gap-1 text-destructive">
                                <AlertCircle className="h-3 w-3" />
                                {row.status}
                              </span>
                            ) : (
                              <span className="flex items-center gap-1 text-success">
                                <CheckCircle2 className="h-3 w-3" />
                                Valid
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="rounded-md bg-secondary/50 p-4 text-sm text-muted-foreground">
                  Found <strong>2</strong> valid properties and <strong>1</strong> with errors. Errors will be skipped.
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-border p-4 flex gap-3">
            <Drawer.Close asChild>
              <GhostButton className="flex-1">Cancel</GhostButton>
            </Drawer.Close>
            {step === 2 && (
              <PrimaryButton className="flex-1" onClick={handleImport} disabled={isUploading}>
                {isUploading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Import Valid Rows
              </PrimaryButton>
            )}
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
