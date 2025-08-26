import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Badge } from "../ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { 
  Coins, 
  DollarSign, 
  Wallet, 
  TrendingUp, 
  Eye, 
  Upload,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle
} from "lucide-react";
import { useUser } from "../UserContext";

export function Finance() {
  const { user, transactions, commission } = useUser();
  const [selectedTransaction, setSelectedTransaction] = useState<any>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle size={16} className="text-green-600" />;
      case "pending":
        return <Clock size={16} className="text-yellow-600" />;
      case "failed":
        return <XCircle size={16} className="text-red-600" />;
      default:
        return <Clock size={16} className="text-gray-600" />;
    }
  };

  const TransactionDetailsModal = () => (
    <Dialog open={!!selectedTransaction} onOpenChange={() => setSelectedTransaction(null)}>
      <DialogContent>
        <DialogTitle>Transaction Details</DialogTitle>
        <DialogDescription>
          Complete information about this transaction
        </DialogDescription>
        {selectedTransaction && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm text-gray-500">Transaction ID</Label>
                <p className="font-medium">{selectedTransaction.id}</p>
              </div>
              <div>
                <Label className="text-sm text-gray-500">Status</Label>
                <div className="flex items-center space-x-2">
                  {getStatusIcon(selectedTransaction.status)}
                  <span className="capitalize">{selectedTransaction.status}</span>
                </div>
              </div>
              <div>
                <Label className="text-sm text-gray-500">Amount</Label>
                <p className={`font-medium ${
                  selectedTransaction.type === "credit" ? "text-green-600" : "text-red-600"
                }`}>
                  {selectedTransaction.type === "credit" ? "+" : "-"}${selectedTransaction.amount}
                </p>
              </div>
              <div>
                <Label className="text-sm text-gray-500">Date</Label>
                <p className="font-medium">{selectedTransaction.date}</p>
              </div>
            </div>
            <div>
              <Label className="text-sm text-gray-500">Description</Label>
              <p className="font-medium">{selectedTransaction.description}</p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );

  const UploadIDModal = () => (
    <Dialog open={showUploadModal} onOpenChange={setShowUploadModal}>
      <DialogContent>
        <DialogTitle>Upload ID for Verification</DialogTitle>
        <DialogDescription>
          Please upload a clear photo of your government-issued ID to verify your account
        </DialogDescription>
        <div className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <Upload size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 mb-2">Click to upload or drag and drop</p>
            <p className="text-sm text-gray-500">PNG, JPG up to 10MB</p>
            <Input type="file" className="hidden" accept="image/*" />
          </div>
          <div className="flex space-x-3">
            <Button 
              variant="outline" 
              onClick={() => setShowUploadModal(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button 
              className="bg-brand-orange hover:bg-brand-orange/90 text-white flex-1"
              onClick={() => setShowUploadModal(false)}
            >
              Upload ID
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-brand-black">Finance</h1>
        <p className="text-gray-600">Manage your trade points, commissions, and wallet</p>
      </div>

      <Tabs defaultValue="trade-points" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="trade-points">My Trade Point</TabsTrigger>
          <TabsTrigger value="commission">Commission</TabsTrigger>
          <TabsTrigger value="wallet">Wallet</TabsTrigger>
        </TabsList>

        {/* My Trade Point */}
        <TabsContent value="trade-points" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Coins size={24} className="text-brand-orange" />
                <span>Trade Points Balance</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-brand-blue mb-2">
                {user?.tradePoints.toLocaleString()} Points
              </div>
              <p className="text-gray-600">Available for trading and platform services</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
              <CardDescription>Your recent trade point transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {transactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                    onClick={() => setSelectedTransaction(transaction)}
                  >
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(transaction.status)}
                      <div>
                        <p className="font-medium">{transaction.description}</p>
                        <p className="text-sm text-gray-500">{transaction.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-medium ${
                        transaction.type === "credit" ? "text-green-600" : "text-red-600"
                      }`}>
                        {transaction.type === "credit" ? "+" : "-"}{transaction.amount} Points
                      </p>
                      <Button variant="ghost" size="sm">
                        <Eye size={16} className="mr-1" />
                        View
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Commission */}
        <TabsContent value="commission" className="space-y-6">
          {!user?.isVerified ? (
            <Card>
              <CardContent className="text-center py-12">
                <AlertTriangle size={48} className="text-yellow-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Verification Required</h3>
                <p className="text-gray-600 mb-6">
                  You need to verify your account to access commission features and withdraw earnings.
                </p>
                <Button 
                  onClick={() => setShowUploadModal(true)}
                  className="bg-brand-orange hover:bg-brand-orange/90 text-white"
                >
                  <Upload size={16} className="mr-2" />
                  Upload ID to Verify
                </Button>
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm text-gray-500">Total Amount</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-brand-blue">
                      ${commission.totalAmount.toLocaleString()}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm text-gray-500">Available Amount</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">
                      ${commission.availableAmount.toLocaleString()}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm text-gray-500">Pending Amount</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-yellow-600">
                      ${commission.pendingAmount.toLocaleString()}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm text-gray-500">Monthly Income</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-brand-orange">
                      ${commission.monthlyIncome.toLocaleString()}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Commission Overview</CardTitle>
                  <CardDescription>Your earnings from copy trading activities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <TrendingUp size={24} className="text-green-600" />
                        <div>
                          <p className="font-medium">Ready to Withdraw</p>
                          <p className="text-sm text-gray-600">Available for immediate withdrawal</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-green-600">
                          ${commission.availableAmount.toLocaleString()}
                        </p>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                          Withdraw
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </TabsContent>

        {/* Wallet */}
        <TabsContent value="wallet" className="space-y-6">
          {!user?.isVerified ? (
            <Card>
              <CardContent className="text-center py-12">
                <Wallet size={48} className="text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Unverified Account</h3>
                <p className="text-gray-600 mb-6">
                  Unverified accounts cannot add a bank account or make withdrawals. 
                  Please complete your account verification first.
                </p>
                <Button 
                  onClick={() => setShowUploadModal(true)}
                  className="bg-brand-orange hover:bg-brand-orange/90 text-white"
                >
                  <Upload size={16} className="mr-2" />
                  Verify Account
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Wallet History</CardTitle>
                <CardDescription>Your withdrawal and deposit history</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Wallet size={48} className="text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No wallet transactions yet</p>
                  <Button className="mt-4 bg-brand-blue hover:bg-brand-blue/90 text-white">
                    Add Bank Account
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      <TransactionDetailsModal />
      <UploadIDModal />
    </div>
  );
}