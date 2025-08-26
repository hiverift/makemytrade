import { useState } from "react";
import { Dialog, DialogContent, DialogOverlay, DialogTitle, DialogDescription, DialogHeader } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { X, User, Users, TrendingUp, Eye, EyeOff } from "lucide-react";
import { useUser } from "./UserContext";
import { toast } from "sonner@2.0.3";

interface ConnectTradingAccountProps {
  isOpen: boolean;
  onClose: () => void;
}

type Step = "account-type" | "master-connection" | "copier-connection";
type AccountType = "master" | "copier" | "";

export function ConnectTradingAccount({ isOpen, onClose }: ConnectTradingAccountProps) {
  const { addTradingAccount } = useUser();
  const [currentStep, setCurrentStep] = useState<Step>("account-type");
  const [accountType, setAccountType] = useState<AccountType>("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  const [connectionForm, setConnectionForm] = useState({
    accountType: "MT4",
    brokerName: "",
    accountName: "",
    loginId: "",
    password: ""
  });

  const handleAccountTypeNext = () => {
    if (accountType === "master") {
      setCurrentStep("master-connection");
    } else if (accountType === "copier") {
      setCurrentStep("copier-connection");
    }
  };

  const handleConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptTerms) return;
    
    setIsConnecting(true);

    // Simulate API connection process
    setTimeout(() => {
      // Add the trading account to user context
      addTradingAccount({
        accountName: connectionForm.accountName,
        brokerName: connectionForm.brokerName,
        accountId: connectionForm.loginId,
        accountType: connectionForm.accountType as "MT4" | "MT5",
        type: accountType as "master" | "copier",
        status: "pending"
      });

      setIsConnecting(false);
      onClose();
      
      // Reset form
      resetForm();
      
      toast.success(`${accountType === "master" ? "Master" : "Copier"} account connected successfully! Verification in progress.`);
    }, 2000);
  };

  const resetForm = () => {
    setCurrentStep("account-type");
    setAccountType("");
    setAcceptTerms(false);
    setShowPassword(false);
    setConnectionForm({
      accountType: "MT4",
      brokerName: "",
      accountName: "",
      loginId: "",
      password: ""
    });
  };

  const handleCancel = () => {
    onClose();
    resetForm();
  };

  const handleBack = () => {
    setCurrentStep("account-type");
    setAcceptTerms(false);
  };

  const getDialogTitle = () => {
    switch (currentStep) {
      case "account-type":
        return "Choose Account Type";
      case "master-connection":
      case "copier-connection":
        return "Connect Trading Account";
      default:
        return "Connect Account";
    }
  };

  const getDialogDescription = () => {
    switch (currentStep) {
      case "account-type":
        return "Select whether you want to be a Master trader sharing strategies or a Copier following other traders.";
      case "master-connection":
        return "Connect your trading account to start sharing your strategies with other traders.";
      case "copier-connection":
        return "Connect your trading account to start copying successful traders automatically.";
      default:
        return "Connect your trading account to get started.";
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[600px] p-0 border-0 shadow-2xl">
        <DialogTitle className="sr-only">{getDialogTitle()}</DialogTitle>
        <DialogDescription className="sr-only">{getDialogDescription()}</DialogDescription>
        
        <div className="bg-white rounded-xl overflow-hidden">
          {/* Header */}
          <DialogHeader className="flex flex-row items-center justify-between p-6 border-b text-left">
            <h2 className="text-xl font-bold text-brand-black">
              {getDialogTitle()}
            </h2>
            <button
              onClick={handleCancel}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={20} className="text-gray-500" />
            </button>
          </DialogHeader>

          {/* Step 1: Choose Account Type */}
          {currentStep === "account-type" && (
            <div className="p-6 space-y-6">
              <RadioGroup value={accountType} onValueChange={(value) => setAccountType(value as AccountType)}>
                <div className="space-y-4">
                  {/* Master Option */}
                  <div className="relative">
                    <div 
                      className={`flex items-start space-x-4 p-6 rounded-xl border-2 cursor-pointer transition-all ${
                        accountType === "master" 
                          ? "border-brand-blue bg-blue-50" 
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setAccountType("master")}
                    >
                      <RadioGroupItem value="master" id="master" className="mt-1" />
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-brand-blue/10 rounded-lg flex items-center justify-center">
                            <TrendingUp size={20} className="text-brand-blue" />
                          </div>
                          <div>
                            <Label htmlFor="master" className="text-lg font-semibold text-brand-black cursor-pointer">
                              Master
                            </Label>
                          </div>
                        </div>
                        <p className="text-gray-600 leading-relaxed">
                          Experienced traders who share strategies for others to copy & earn commissions.
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span>✓ Earn from copiers</span>
                          <span>✓ Share strategies</span>
                          <span>✓ Build following</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Copier Option */}
                  <div className="relative">
                    <div 
                      className={`flex items-start space-x-4 p-6 rounded-xl border-2 cursor-pointer transition-all ${
                        accountType === "copier" 
                          ? "border-brand-blue bg-blue-50" 
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setAccountType("copier")}
                    >
                      <RadioGroupItem value="copier" id="copier" className="mt-1" />
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-brand-orange/10 rounded-lg flex items-center justify-center">
                            <Users size={20} className="text-brand-orange" />
                          </div>
                          <div>
                            <Label htmlFor="copier" className="text-lg font-semibold text-brand-black cursor-pointer">
                              Copier
                            </Label>
                          </div>
                        </div>
                        <p className="text-gray-600 leading-relaxed">
                          Traders who replicate Master strategies in their own accounts.
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span>✓ Copy successful traders</span>
                          <span>✓ Automated trading</span>
                          <span>✓ Risk management</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </RadioGroup>

              {/* Bottom Buttons */}
              <div className="flex justify-end space-x-4 pt-4">
                <Button
                  variant="outline"
                  onClick={handleCancel}
                  className="px-6 border-brand-black text-brand-black hover:bg-gray-50"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleAccountTypeNext}
                  disabled={!accountType}
                  className="px-6 bg-brand-orange hover:bg-brand-orange/90 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </Button>
              </div>
            </div>
          )}

          {/* Step 2A: Master Account Connection */}
          {currentStep === "master-connection" && (
            <div className="p-6 space-y-6">
              <form onSubmit={handleConnect} className="space-y-4">
                {/* Account Type Dropdown */}
                <div className="space-y-2">
                  <Label className="text-brand-black">Account Type</Label>
                  <Select value={connectionForm.accountType} onValueChange={(value) => setConnectionForm({ ...connectionForm, accountType: value })}>
                    <SelectTrigger className="h-12 border-gray-300 focus:border-brand-blue">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="MT4">MT4</SelectItem>
                      <SelectItem value="MT5">MT5</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Broker Name */}
                <div className="space-y-2">
                  <Label className="text-brand-black">Enter Broker Name</Label>
                  <Input
                    type="text"
                    placeholder="e.g., XM, FXCM, IG Markets"
                    value={connectionForm.brokerName}
                    onChange={(e) => setConnectionForm({ ...connectionForm, brokerName: e.target.value })}
                    className="h-12 border-gray-300 focus:border-brand-blue"
                    required
                  />
                </div>

                {/* Account Name */}
                <div className="space-y-2">
                  <Label className="text-brand-black">Enter Account Name</Label>
                  <Input
                    type="text"
                    placeholder="Choose a unique account name"
                    value={connectionForm.accountName}
                    onChange={(e) => setConnectionForm({ ...connectionForm, accountName: e.target.value })}
                    className="h-12 border-gray-300 focus:border-brand-blue"
                    required
                  />
                  <p className="text-sm text-gray-500">
                    <strong>Note:</strong> Account name CANNOT be changed, set wisely.
                  </p>
                </div>

                {/* Login ID */}
                <div className="space-y-2">
                  <Label className="text-brand-black">Enter ID Login</Label>
                  <Input
                    type="text"
                    placeholder="Your trading account login ID"
                    value={connectionForm.loginId}
                    onChange={(e) => setConnectionForm({ ...connectionForm, loginId: e.target.value })}
                    className="h-12 border-gray-300 focus:border-brand-blue"
                    required
                  />
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <Label className="text-brand-black">Enter Password</Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Your trading account password"
                      value={connectionForm.password}
                      onChange={(e) => setConnectionForm({ ...connectionForm, password: e.target.value })}
                      className="h-12 pr-10 border-gray-300 focus:border-brand-blue"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                {/* Terms Checkbox */}
                <div className="flex items-start space-x-3 pt-2">
                  <Checkbox
                    id="terms-master"
                    checked={acceptTerms}
                    onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
                    className="mt-1"
                  />
                  <Label htmlFor="terms-master" className="text-sm text-gray-600 leading-relaxed">
                    I have read and accepted the{" "}
                    <a href="#" className="text-brand-orange hover:text-brand-orange/80">
                      Trading Account Connection Agreement
                    </a>{" "}
                    and all other terms.
                  </Label>
                </div>

                {/* Bottom Buttons */}
                <div className="flex justify-between pt-4">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={handleBack}
                    className="text-gray-600 hover:text-brand-blue"
                    disabled={isConnecting}
                  >
                    ← Back
                  </Button>
                  <div className="flex space-x-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleCancel}
                      className="px-6 border-brand-black text-brand-black hover:bg-gray-50"
                      disabled={isConnecting}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={!acceptTerms || isConnecting}
                      className="px-6 bg-brand-orange hover:bg-brand-orange/90 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isConnecting ? "Connecting..." : "Connect"}
                    </Button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* Step 2B: Copier Account Connection */}
          {currentStep === "copier-connection" && (
            <div className="p-6 space-y-6">
              <form onSubmit={handleConnect} className="space-y-4">
                {/* Account Type Dropdown */}
                <div className="space-y-2">
                  <Label className="text-brand-black">Account Type</Label>
                  <Select value={connectionForm.accountType} onValueChange={(value) => setConnectionForm({ ...connectionForm, accountType: value })}>
                    <SelectTrigger className="h-12 border-gray-300 focus:border-brand-blue">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="MT4">MT4</SelectItem>
                      <SelectItem value="MT5">MT5</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Broker Name */}
                <div className="space-y-2">
                  <Label className="text-brand-black">Enter Broker Name</Label>
                  <Input
                    type="text"
                    placeholder="e.g., XM, FXCM, IG Markets"
                    value={connectionForm.brokerName}
                    onChange={(e) => setConnectionForm({ ...connectionForm, brokerName: e.target.value })}
                    className="h-12 border-gray-300 focus:border-brand-blue"
                    required
                  />
                </div>

                {/* Account Name */}
                <div className="space-y-2">
                  <Label className="text-brand-black">Enter Account Name</Label>
                  <Input
                    type="text"
                    placeholder="Choose a unique account name"
                    value={connectionForm.accountName}
                    onChange={(e) => setConnectionForm({ ...connectionForm, accountName: e.target.value })}
                    className="h-12 border-gray-300 focus:border-brand-blue"
                    required
                  />
                  <p className="text-sm text-gray-500">
                    <strong>Note:</strong> Account name CANNOT be changed, set wisely.
                  </p>
                </div>

                {/* Login ID */}
                <div className="space-y-2">
                  <Label className="text-brand-black">Enter ID Login</Label>
                  <Input
                    type="text"
                    placeholder="Your trading account login ID"
                    value={connectionForm.loginId}
                    onChange={(e) => setConnectionForm({ ...connectionForm, loginId: e.target.value })}
                    className="h-12 border-gray-300 focus:border-brand-blue"
                    required
                  />
                </div>

                {/* Trading Password - Different label for Copier */}
                <div className="space-y-2">
                  <Label className="text-brand-black">Enter Trading Password (Required by WeCopyTrade)</Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Your trading account password"
                      value={connectionForm.password}
                      onChange={(e) => setConnectionForm({ ...connectionForm, password: e.target.value })}
                      className="h-12 pr-10 border-gray-300 focus:border-brand-blue"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  <p className="text-sm text-gray-500">
                    This password allows WeCopyTrade to execute trades on your behalf automatically.
                  </p>
                </div>

                {/* Terms Checkbox */}
                <div className="flex items-start space-x-3 pt-2">
                  <Checkbox
                    id="terms-copier"
                    checked={acceptTerms}
                    onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
                    className="mt-1"
                  />
                  <Label htmlFor="terms-copier" className="text-sm text-gray-600 leading-relaxed">
                    I have read and accepted the{" "}
                    <a href="#" className="text-brand-orange hover:text-brand-orange/80">
                      Trading Account Connection Agreement
                    </a>{" "}
                    and all other terms.
                  </Label>
                </div>

                {/* Bottom Buttons */}
                <div className="flex justify-between pt-4">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={handleBack}
                    className="text-gray-600 hover:text-brand-blue"
                    disabled={isConnecting}
                  >
                    ← Back
                  </Button>
                  <div className="flex space-x-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleCancel}
                      className="px-6 border-brand-black text-brand-black hover:bg-gray-50"
                      disabled={isConnecting}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={!acceptTerms || isConnecting}
                      className="px-6 bg-brand-orange hover:bg-brand-orange/90 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isConnecting ? "Connecting..." : "Connect"}
                    </Button>
                  </div>
                </div>
              </form>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}