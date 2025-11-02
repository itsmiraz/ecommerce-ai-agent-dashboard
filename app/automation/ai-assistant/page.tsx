"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Button } from "@/components/ui/button"
import { SectionCard } from "@/components/ui/section-card"
import { ToggleSwitch } from "@/components/ui/toggle-switch"
import { TextareaWithLabel } from "@/components/ui/textarea-with-label"
import { InputWithLabel } from "@/components/ui/input-with-label"
import { MultiSelectDropdown } from "@/components/ui/multi-select-dropdown"
import { FileUploadBox } from "@/components/ui/file-upload-box"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Bot, MessageSquare, Settings, BookOpen, Zap, Globe, Eye, Save } from "lucide-react"

interface AIAssistantState {
  // Hero Controls
  virtualCustomerSupport: boolean
  conversationSummary: boolean
  messageAutomation: boolean
  suggestiveAI: boolean

  // AI Behavior
  aiCanPlaceOrders: boolean
  aiCanHandleOrderQueries: boolean
  pauseAI: boolean
  stockCheckBeforeOrder: boolean
  orderQueryHandling: string
  pauseDuration: string
  lastMessageBeforePause: string
  responseLimit: string
  specificContacts: string[]

  // Information Collection
  collectInfo: string
  collectOrderInfo: string
  collectIssueInfo: string

  // AI Instructions
  mainGuidelines: string
  conversationBehavior: string

  // Knowledge Base
  knowledgeBaseFiles: File[]
  neverReplyWhen: string
  replyWhenMissing: string
  companyOverview: string
  contactInfo: string
  shippingDelivery: string
  paymentMethods: string
  policies: string
  faq: string
  additionalInstructions: string

  // Examples
  exampleConversation: string

  // Language Settings
  preferredLanguages: string[]
  summaryLanguage: string

  // Advanced Settings
  messageFieldDescription: string
  imageFieldDescription: string
}

export default function AIAssistantPage() {
  const [state, setState] = useState<AIAssistantState>({
    // Hero Controls
    virtualCustomerSupport: true,
    conversationSummary: true,
    messageAutomation: false,
    suggestiveAI: true,

    // AI Behavior
    aiCanPlaceOrders: false,
    aiCanHandleOrderQueries: true,
    pauseAI: false,
    stockCheckBeforeOrder: true,
    orderQueryHandling: "Provide order status updates and help with tracking information.",
    pauseDuration: "30",
    lastMessageBeforePause: "Let me connect you with a team member for further assistance.",
    responseLimit: "high",
    specificContacts: ["sales@company.com", "support@company.com"],

    // Information Collection
    collectInfo: "",
    collectOrderInfo: "Customer name, email, phone number, order history",
    collectIssueInfo: "Issue description, order reference, customer contact information",

    // AI Instructions
    mainGuidelines: "Be helpful, professional, and concise. Always prioritize customer satisfaction.",
    conversationBehavior: "Maintain a friendly tone while being efficient. Escalate to human support when needed.",

    // Knowledge Base
    knowledgeBaseFiles: [],
    neverReplyWhen: "When customer asks about refund policies (direct to support)",
    replyWhenMissing: "When information is insufficient, ask clarifying questions",
    companyOverview: "Premium e-commerce platform for modern products",
    contactInfo: "support@example.com, +1-800-123-4567",
    shippingDelivery: "Free shipping on orders over $50. Delivery in 3-5 business days.",
    paymentMethods: "Credit cards, PayPal, Apple Pay, Google Pay",
    policies: "30-day return policy, 1-year warranty on all products",
    faq: "Common questions about shipping, returns, and product care",
    additionalInstructions: "Always confirm order details before processing",

    // Examples
    exampleConversation: "",

    // Language Settings
    preferredLanguages: ["en"],
    summaryLanguage: "en",

    // Advanced Settings
    messageFieldDescription: "",
    imageFieldDescription: "",
  })

  const languageOptions = [
    { value: "en", label: "English" },
    { value: "es", label: "Spanish" },
    { value: "fr", label: "French" },
    { value: "de", label: "German" },
    { value: "it", label: "Italian" },
    { value: "ja", label: "Japanese" },
    { value: "zh", label: "Chinese" },
  ]

  const contactOptions = [
    { value: "sales@company.com", label: "sales@company.com" },
    { value: "support@company.com", label: "support@company.com" },
    { value: "info@company.com", label: "info@company.com" },
    { value: "billing@company.com", label: "billing@company.com" },
  ]

  const handleSave = () => {
    console.log("Saving AI Assistant settings:", state)
    // API call would go here
  }

  const handleProcessFiles = () => {
    console.log("Processing files:", state.knowledgeBaseFiles)
    // File processing logic would go here
  }

  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto pb-8">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-8">
          <BreadcrumbItem>
            <BreadcrumbLink href="/settings">Settings</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <span className="text-foreground font-medium">AI Assistant</span>
          </BreadcrumbItem>
        </Breadcrumb>

        {/* Header with Preview Button */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">AI Assistant Settings</h1>
            <p className="text-muted-foreground">
              Configure your AI agent behavior, knowledge base, and automation settings
            </p>
          </div>
          <Button variant="outline" className="flex items-center gap-2 bg-transparent">
            <Eye size={18} />
            Preview AI Agent
          </Button>
        </div>

        {/* Sticky Save Bar */}
        <div className="sticky top-0 z-40 -mx-4 px-4 py-4 bg-background border-b border-border mb-8 -mb-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Changes will be saved automatically</p>
            <Button onClick={handleSave} className="flex items-center gap-2">
              <Save size={18} />
              Save Settings
            </Button>
          </div>
        </div>

        <div className="space-y-8">
          {/* 1. Hero Controls */}
          <SectionCard
            title="AI Agent Status"
            description="Enable or disable AI features for your store"
            icon={<Bot size={24} />}
          >
            <div className="space-y-4">
              <ToggleSwitch
                id="virtualCustomerSupport"
                label="Virtual Customer Support Agent"
                description="Enable AI to handle customer inquiries and support requests"
                checked={state.virtualCustomerSupport}
                onCheckedChange={(checked) => setState({ ...state, virtualCustomerSupport: checked })}
              />
              <Separator />
              <ToggleSwitch
                id="conversationSummary"
                label="Automated Conversation Summary"
                description="AI will summarize customer conversations for record keeping"
                checked={state.conversationSummary}
                onCheckedChange={(checked) => setState({ ...state, conversationSummary: checked })}
              />
              <Separator />
              <ToggleSwitch
                id="messageAutomation"
                label="Enable Message Automation"
                description="Allow AI to send automated responses"
                checked={state.messageAutomation}
                onCheckedChange={(checked) => setState({ ...state, messageAutomation: checked })}
              />
              <Separator />
              <ToggleSwitch
                id="suggestiveAI"
                label="Suggestive AI"
                description="Show AI suggestions to human agents during conversations"
                checked={state.suggestiveAI}
                onCheckedChange={(checked) => setState({ ...state, suggestiveAI: checked })}
              />
            </div>
          </SectionCard>

          {/* 2. AI Behavior Settings */}
          <SectionCard
            title="AI Behavior Settings"
            description="Configure how your AI handles orders and queries"
            icon={<Zap size={24} />}
          >
            <div className="space-y-6">
              <div className="space-y-4">
                <ToggleSwitch
                  id="aiCanPlaceOrders"
                  label="AI can place orders"
                  description="Allow AI to process orders directly"
                  checked={state.aiCanPlaceOrders}
                  onCheckedChange={(checked) => setState({ ...state, aiCanPlaceOrders: checked })}
                />
                <Separator />
                <ToggleSwitch
                  id="aiCanHandleOrderQueries"
                  label="AI can handle order queries"
                  description="Enable AI to respond to order-related questions"
                  checked={state.aiCanHandleOrderQueries}
                  onCheckedChange={(checked) => setState({ ...state, aiCanHandleOrderQueries: checked })}
                />
                <Separator />
                <ToggleSwitch
                  id="stockCheckBeforeOrder"
                  label="Stock Check Before Order"
                  description="AI will verify stock availability before confirming orders"
                  checked={state.stockCheckBeforeOrder}
                  onCheckedChange={(checked) => setState({ ...state, stockCheckBeforeOrder: checked })}
                />
              </div>

              <Separator />

              <TextareaWithLabel
                id="orderQueryHandling"
                label="How do you want to handle order queries?"
                placeholder="Describe your preferred approach..."
                value={state.orderQueryHandling}
                onChange={(value) => setState({ ...state, orderQueryHandling: value })}
                rows={3}
                required
              />

              <div className="grid grid-cols-2 gap-4">
                <InputWithLabel
                  id="pauseDuration"
                  label="AI Pause Duration (seconds)"
                  type="number"
                  placeholder="30"
                  value={state.pauseDuration}
                  onChange={(value) => setState({ ...state, pauseDuration: value })}
                />
                <div className="space-y-2">
                  <label className="text-sm font-medium">AI Response Limit</label>
                  <Select
                    value={state.responseLimit}
                    onValueChange={(value) => setState({ ...state, responseLimit: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low (5 messages)</SelectItem>
                      <SelectItem value="medium">Medium (10 messages)</SelectItem>
                      <SelectItem value="high">High (20 messages)</SelectItem>
                      <SelectItem value="unlimited">Unlimited</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <TextareaWithLabel
                id="lastMessageBeforePause"
                label="Last Message Before AI Pause"
                placeholder="What should AI say before pausing..."
                value={state.lastMessageBeforePause}
                onChange={(value) => setState({ ...state, lastMessageBeforePause: value })}
                rows={3}
              />

              <MultiSelectDropdown
                id="specificContacts"
                label="Select specific contacts for AI to contact"
                options={contactOptions}
                selected={state.specificContacts}
                onSelectedChange={(selected) => setState({ ...state, specificContacts: selected })}
                placeholder="Choose contacts..."
              />
            </div>
          </SectionCard>

          {/* 3. Information Collection */}
          <SectionCard
            title="Information Collection"
            description="Specify what information AI should collect"
            icon={<MessageSquare size={24} />}
          >
            <div className="space-y-4">
              <TextareaWithLabel
                id="collectInfo"
                label="Collect Information"
                placeholder="What information should the AI collect?"
                value={state.collectInfo}
                onChange={(value) => setState({ ...state, collectInfo: value })}
                rows={3}
              />

              <TextareaWithLabel
                id="collectOrderInfo"
                label="Information while receiving orders"
                placeholder="Specify information to collect during order placement..."
                value={state.collectOrderInfo}
                onChange={(value) => setState({ ...state, collectOrderInfo: value })}
                rows={3}
                required
              />

              <TextareaWithLabel
                id="collectIssueInfo"
                label="Information while receiving issues"
                placeholder="Specify information to collect for customer issues..."
                value={state.collectIssueInfo}
                onChange={(value) => setState({ ...state, collectIssueInfo: value })}
                rows={3}
                required
              />
            </div>
          </SectionCard>

          {/* 4. AI Instructions */}
          <SectionCard
            title="AI Instructions"
            description="Set guidelines for AI behavior"
            icon={<BookOpen size={24} />}
          >
            <div className="space-y-4">
              <TextareaWithLabel
                id="mainGuidelines"
                label="Main Guidelines"
                placeholder="Enter core instructions for the AI..."
                value={state.mainGuidelines}
                onChange={(value) => setState({ ...state, mainGuidelines: value })}
                rows={4}
              />

              <TextareaWithLabel
                id="conversationBehavior"
                label="AI Conversation Behavior"
                placeholder="Describe how the AI should conduct conversations..."
                value={state.conversationBehavior}
                onChange={(value) => setState({ ...state, conversationBehavior: value })}
                rows={4}
              />
            </div>
          </SectionCard>

          {/* 5. Knowledge Base Upload */}
          <SectionCard
            title="Knowledge Base"
            description="Upload documents and set knowledge parameters"
            icon={<BookOpen size={24} />}
          >
            <div className="space-y-6">
              <FileUploadBox
                id="knowledgeBase"
                label="Upload Knowledge Base Files"
                description="Supported formats: PDF, TXT, DOC, DOCX (Max 50MB each)"
                onFilesSelect={(files) => setState({ ...state, knowledgeBaseFiles: files })}
                acceptedFormats={["pdf", "txt", "doc", "docx"]}
              />

              <Button onClick={handleProcessFiles} className="w-full">
                Upload & Process Files
              </Button>

              <Separator />

              <TextareaWithLabel
                id="neverReplyWhen"
                label="When AI should never reply"
                placeholder="Describe scenarios where AI should NOT respond..."
                value={state.neverReplyWhen}
                onChange={(value) => setState({ ...state, neverReplyWhen: value })}
                rows={3}
              />

              <TextareaWithLabel
                id="replyWhenMissing"
                label="Reply when missing relevant info"
                placeholder="How should AI handle missing information..."
                value={state.replyWhenMissing}
                onChange={(value) => setState({ ...state, replyWhenMissing: value })}
                rows={3}
              />

              <InputWithLabel
                id="companyOverview"
                label="Company Overview"
                placeholder="Brief description of your company..."
                value={state.companyOverview}
                onChange={(value) => setState({ ...state, companyOverview: value })}
                required
              />

              <InputWithLabel
                id="contactInfo"
                label="Contact Info"
                placeholder="Customer support contact information..."
                value={state.contactInfo}
                onChange={(value) => setState({ ...state, contactInfo: value })}
                required
              />

              <InputWithLabel
                id="shippingDelivery"
                label="Shipping & Delivery"
                placeholder="Shipping and delivery information..."
                value={state.shippingDelivery}
                onChange={(value) => setState({ ...state, shippingDelivery: value })}
              />

              <InputWithLabel
                id="paymentMethods"
                label="Payment Methods"
                placeholder="List accepted payment methods..."
                value={state.paymentMethods}
                onChange={(value) => setState({ ...state, paymentMethods: value })}
              />

              <InputWithLabel
                id="policies"
                label="Policies"
                placeholder="Return, refund, and other policies..."
                value={state.policies}
                onChange={(value) => setState({ ...state, policies: value })}
              />

              <InputWithLabel
                id="faq"
                label="FAQ"
                placeholder="Frequently asked questions and answers..."
                value={state.faq}
                onChange={(value) => setState({ ...state, faq: value })}
              />

              <TextareaWithLabel
                id="additionalInstructions"
                label="Additional Instructions"
                placeholder="Any other instructions for the AI..."
                value={state.additionalInstructions}
                onChange={(value) => setState({ ...state, additionalInstructions: value })}
                rows={3}
              />
            </div>
          </SectionCard>

          {/* 6. AI Response Examples */}
          <SectionCard
            title="AI Response Examples"
            description="Provide example conversations for training"
            icon={<MessageSquare size={24} />}
          >
            <TextareaWithLabel
              id="exampleConversation"
              label="Add example conversation"
              placeholder="Example: Customer: 'What's the shipping time?' AI: 'We offer free 3-5 day shipping...'"
              value={state.exampleConversation}
              onChange={(value) => setState({ ...state, exampleConversation: value })}
              rows={5}
            />
          </SectionCard>

          {/* 7. Language Settings */}
          <SectionCard
            title="Language Settings"
            description="Configure language preferences"
            icon={<Globe size={24} />}
          >
            <div className="space-y-4">
              <MultiSelectDropdown
                id="preferredLanguages"
                label="Preferred language"
                options={languageOptions}
                selected={state.preferredLanguages}
                onSelectedChange={(selected) => setState({ ...state, preferredLanguages: selected })}
              />

              <div className="space-y-2">
                <label className="text-sm font-medium">Language for conversation summary</label>
                <Select
                  value={state.summaryLanguage}
                  onValueChange={(value) => setState({ ...state, summaryLanguage: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {languageOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </SectionCard>

          {/* 8. Advanced Settings */}
          <Accordion type="single" collapsible>
            <AccordionItem value="advanced" className="border border-border rounded-lg px-4">
              <AccordionTrigger className="hover:no-underline py-4">
                <div className="flex items-center gap-3">
                  <Settings size={20} />
                  <div className="text-left">
                    <p className="font-semibold">Advanced Settings</p>
                    <p className="text-xs text-muted-foreground">Do not modify unless necessary</p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4 pt-2">
                <div className="space-y-4">
                  <TextareaWithLabel
                    id="messageFieldDescription"
                    label="Message Field Description"
                    placeholder="Technical description of message field..."
                    value={state.messageFieldDescription}
                    onChange={(value) => setState({ ...state, messageFieldDescription: value })}
                    rows={3}
                  />

                  <TextareaWithLabel
                    id="imageFieldDescription"
                    label="Image Field Description"
                    placeholder="Technical description of image field..."
                    value={state.imageFieldDescription}
                    onChange={(value) => setState({ ...state, imageFieldDescription: value })}
                    rows={3}
                  />
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* Save Button at Bottom */}
          <div className="flex items-center justify-between pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">Last saved: 2 minutes ago</p>
            <Button onClick={handleSave} size="lg" className="flex items-center gap-2">
              <Save size={20} />
              Save All Settings
            </Button>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
