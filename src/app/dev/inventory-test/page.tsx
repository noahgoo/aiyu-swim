"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface InventoryState {
  tops: Record<string, number>;
  bottoms: Record<string, number>;
}

interface LogEntry {
  id: string;
  timestamp: string;
  action: string;
  success: boolean;
  message: string;
  details?: {
    itemType?: string;
    size?: string;
    quantity?: number;
    previousValue?: number;
    newValue?: number;
  };
}

const SIZES = ["XS", "S", "M", "L"];

export default function InventoryTestPage() {
  const [secret, setSecret] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [inventory, setInventory] = useState<InventoryState | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([]);

  // Form state
  const [selectedItemType, setSelectedItemType] = useState<string>("top");
  const [selectedSize, setSelectedSize] = useState<string>("S");
  const [quantity, setQuantity] = useState<string>("1");

  // Load secret from localStorage on mount
  useEffect(() => {
    const savedSecret = localStorage.getItem("dev-test-secret");
    if (savedSecret) {
      setSecret(savedSecret);
    }
  }, []);

  const addLog = (
    action: string,
    success: boolean,
    message: string,
    details?: LogEntry["details"]
  ) => {
    const entry: LogEntry = {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      action,
      success,
      message,
      details,
    };
    setLogs((prev) => [entry, ...prev].slice(0, 50)); // Keep last 50 entries
  };

  const fetchInventory = async () => {
    if (!secret) {
      addLog("Fetch", false, "No secret key provided");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/dev/inventory-test", {
        headers: {
          Authorization: `Bearer ${secret}`,
        },
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setInventory(data.inventory);
        setIsAuthenticated(true);
        localStorage.setItem("dev-test-secret", secret);
        addLog("Fetch", true, "Inventory loaded successfully");
      } else {
        setIsAuthenticated(false);
        addLog("Fetch", false, data.error || "Failed to fetch inventory");
      }
    } catch (error) {
      setIsAuthenticated(false);
      addLog("Fetch", false, `Error: ${error instanceof Error ? error.message : "Unknown error"}`);
    } finally {
      setIsLoading(false);
    }
  };

  const updateInventory = async (action: "reduce" | "add") => {
    if (!secret) {
      addLog(action === "reduce" ? "Reduce" : "Add", false, "No secret key provided");
      return;
    }

    const qty = parseInt(quantity, 10);
    if (isNaN(qty) || qty < 1) {
      addLog(action === "reduce" ? "Reduce" : "Add", false, "Invalid quantity");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/dev/inventory-test", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${secret}`,
        },
        body: JSON.stringify({
          action,
          itemType: selectedItemType,
          size: selectedSize,
          quantity: qty,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setInventory(data.currentState);
        const prevKey = selectedItemType === "top" ? "tops" : "bottoms";
        const previousValue = data.previousState[prevKey][selectedSize];
        const newValue = data.currentState[prevKey][selectedSize];
        addLog(
          action === "reduce" ? "Reduce" : "Add",
          true,
          data.message,
          {
            itemType: selectedItemType,
            size: selectedSize,
            quantity: qty,
            previousValue,
            newValue,
          }
        );
      } else {
        addLog(
          action === "reduce" ? "Reduce" : "Add",
          false,
          data.error || "Operation failed"
        );
      }
    } catch (error) {
      addLog(
        action === "reduce" ? "Reduce" : "Add",
        false,
        `Error: ${error instanceof Error ? error.message : "Unknown error"}`
      );
    } finally {
      setIsLoading(false);
    }
  };

  const simulatePurchase = async () => {
    if (!secret) {
      addLog("Simulate Purchase", false, "No secret key provided");
      return;
    }

    setIsLoading(true);

    // Reduce both top and bottom by 1 (simulating a suit purchase)
    const topResponse = await fetch("/api/dev/inventory-test", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${secret}`,
      },
      body: JSON.stringify({
        action: "reduce",
        itemType: "top",
        size: selectedSize,
        quantity: 1,
      }),
    });

    const topData = await topResponse.json();

    if (!topResponse.ok || !topData.success) {
      addLog("Simulate Purchase", false, `Top failed: ${topData.error}`);
      setIsLoading(false);
      return;
    }

    const bottomResponse = await fetch("/api/dev/inventory-test", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${secret}`,
      },
      body: JSON.stringify({
        action: "reduce",
        itemType: "bottom",
        size: selectedSize,
        quantity: 1,
      }),
    });

    const bottomData = await bottomResponse.json();

    if (!bottomResponse.ok || !bottomData.success) {
      addLog("Simulate Purchase", false, `Bottom failed: ${bottomData.error}. Note: Top was already reduced.`);
    } else {
      setInventory(bottomData.currentState);
      addLog(
        "Simulate Purchase",
        true,
        `Purchased 1 suit (Top ${selectedSize} + Bottom ${selectedSize})`,
        { size: selectedSize, quantity: 1 }
      );
    }

    setIsLoading(false);
  };

  const getStockColor = (qty: number) => {
    if (qty === 0) return "text-red-600 bg-red-50";
    if (qty <= 5) return "text-yellow-600 bg-yellow-50";
    return "text-green-600 bg-green-50";
  };

  return (
    <div className="container mx-auto max-w-4xl p-6 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Inventory Test Tool</h1>
        <p className="text-gray-500 mt-2">
          Developer tool for testing Supabase inventory updates
        </p>
      </div>

      {/* Authentication Section */}
      <Card>
        <CardHeader>
          <CardTitle>Authentication</CardTitle>
          <CardDescription>
            Enter your DEV_TEST_SECRET to access the inventory testing features
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Input
              type="password"
              placeholder="Enter secret key..."
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              className="flex-1"
            />
            <Button onClick={fetchInventory} disabled={isLoading || !secret}>
              {isLoading ? "Loading..." : "Authenticate"}
            </Button>
          </div>
          {isAuthenticated && (
            <p className="mt-2 text-sm text-green-600">Authenticated successfully</p>
          )}
        </CardContent>
      </Card>

      {isAuthenticated && inventory && (
        <>
          {/* Current Inventory Display */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>Current Inventory</CardTitle>
                  <CardDescription>
                    Live inventory levels from Supabase
                  </CardDescription>
                </div>
                <Button
                  variant="outline"
                  onClick={fetchInventory}
                  disabled={isLoading}
                >
                  Refresh
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                {/* Tops */}
                <div>
                  <h3 className="font-semibold mb-3 text-lg">Tops</h3>
                  <div className="space-y-2">
                    {SIZES.map((size) => (
                      <div
                        key={`top-${size}`}
                        className={`flex justify-between items-center p-3 rounded-lg ${getStockColor(inventory.tops[size] ?? 0)}`}
                      >
                        <span className="font-medium">{size}</span>
                        <span className="font-bold">
                          {inventory.tops[size] ?? 0}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottoms */}
                <div>
                  <h3 className="font-semibold mb-3 text-lg">Bottoms</h3>
                  <div className="space-y-2">
                    {SIZES.map((size) => (
                      <div
                        key={`bottom-${size}`}
                        className={`flex justify-between items-center p-3 rounded-lg ${getStockColor(inventory.bottoms[size] ?? 0)}`}
                      >
                        <span className="font-medium">{size}</span>
                        <span className="font-bold">
                          {inventory.bottoms[size] ?? 0}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Panel */}
          <Card>
            <CardHeader>
              <CardTitle>Test Actions</CardTitle>
              <CardDescription>
                Manually update inventory to test the database connection
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Item Type
                  </label>
                  <Select
                    value={selectedItemType}
                    onValueChange={setSelectedItemType}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="top">Top</SelectItem>
                      <SelectItem value="bottom">Bottom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Size</label>
                  <Select value={selectedSize} onValueChange={setSelectedSize}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select size" />
                    </SelectTrigger>
                    <SelectContent>
                      {SIZES.map((size) => (
                        <SelectItem key={size} value={size}>
                          {size}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Quantity
                  </label>
                  <Input
                    type="number"
                    min="1"
                    max="100"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex gap-4 flex-wrap">
                <Button
                  variant="destructive"
                  onClick={() => updateInventory("reduce")}
                  disabled={isLoading}
                >
                  Reduce Inventory
                </Button>
                <Button
                  variant="default"
                  onClick={() => updateInventory("add")}
                  disabled={isLoading}
                >
                  Add Inventory
                </Button>
                <Button
                  variant="secondary"
                  onClick={simulatePurchase}
                  disabled={isLoading}
                >
                  Simulate Purchase (1 Suit)
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Operation Log */}
          <Card>
            <CardHeader>
              <CardTitle>Operation Log</CardTitle>
              <CardDescription>
                History of inventory operations performed
              </CardDescription>
            </CardHeader>
            <CardContent>
              {logs.length === 0 ? (
                <p className="text-gray-500 text-center py-4">
                  No operations yet
                </p>
              ) : (
                <div className="space-y-2 max-h-80 overflow-y-auto">
                  {logs.map((log) => (
                    <div
                      key={log.id}
                      className={`p-3 rounded-lg border ${
                        log.success
                          ? "bg-green-50 border-green-200"
                          : "bg-red-50 border-red-200"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <span
                            className={`font-semibold ${
                              log.success ? "text-green-700" : "text-red-700"
                            }`}
                          >
                            [{log.action}]
                          </span>{" "}
                          <span className="text-gray-700">{log.message}</span>
                        </div>
                        <span className="text-xs text-gray-500">
                          {new Date(log.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                      {log.details && log.details.previousValue !== undefined && (
                        <div className="mt-1 text-sm text-gray-600">
                          {log.details.itemType?.toUpperCase()} {log.details.size}:{" "}
                          {log.details.previousValue} → {log.details.newValue}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
