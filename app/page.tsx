'use client'

import { useState, useEffect } from 'react'
import {
  MessageSquare,
  Phone,
  DollarSign,
  Instagram,
  Facebook,
  MessageCircle,
  TrendingUp,
  Users,
  Clock,
  CheckCircle,
  AlertCircle,
  Send,
  Bot,
  BarChart3,
  Filter
} from 'lucide-react'
import { format } from 'date-fns'

interface Message {
  id: string
  platform: 'instagram' | 'facebook' | 'messenger'
  sender: string
  content: string
  timestamp: Date
  status: 'unread' | 'read' | 'replied'
  aiGenerated?: boolean
}

interface Call {
  id: string
  platform: 'facebook' | 'messenger'
  caller: string
  duration: number
  timestamp: Date
  type: 'incoming' | 'outgoing' | 'missed'
}

interface Sale {
  id: string
  platform: 'instagram' | 'facebook' | 'messenger'
  customer: string
  amount: number
  timestamp: Date
  status: 'pending' | 'completed' | 'cancelled'
  product: string
}

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'messages' | 'calls' | 'sales'>('messages')
  const [selectedPlatform, setSelectedPlatform] = useState<'all' | 'instagram' | 'facebook' | 'messenger'>('all')
  const [messages, setMessages] = useState<Message[]>([])
  const [calls, setCalls] = useState<Call[]>([])
  const [sales, setSales] = useState<Sale[]>([])
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
  const [replyText, setReplyText] = useState('')
  const [aiMode, setAiMode] = useState(true)

  // Initialize with demo data
  useEffect(() => {
    const demoMessages: Message[] = [
      {
        id: '1',
        platform: 'instagram',
        sender: '@sarah_johnson',
        content: 'Hi! I\'m interested in your product. Can you tell me more about pricing?',
        timestamp: new Date(Date.now() - 1000 * 60 * 5),
        status: 'unread'
      },
      {
        id: '2',
        platform: 'facebook',
        sender: 'Mike Chen',
        content: 'When will my order arrive? I ordered 3 days ago.',
        timestamp: new Date(Date.now() - 1000 * 60 * 15),
        status: 'unread'
      },
      {
        id: '3',
        platform: 'messenger',
        sender: 'Emma Wilson',
        content: 'Do you offer bulk discounts?',
        timestamp: new Date(Date.now() - 1000 * 60 * 30),
        status: 'read'
      },
      {
        id: '4',
        platform: 'instagram',
        sender: '@john_design',
        content: 'Love your products! Just placed an order 🎉',
        timestamp: new Date(Date.now() - 1000 * 60 * 45),
        status: 'replied',
        aiGenerated: true
      },
      {
        id: '5',
        platform: 'facebook',
        sender: 'Lisa Anderson',
        content: 'Is this still available?',
        timestamp: new Date(Date.now() - 1000 * 60 * 60),
        status: 'unread'
      }
    ]

    const demoCalls: Call[] = [
      {
        id: '1',
        platform: 'messenger',
        caller: 'David Miller',
        duration: 324,
        timestamp: new Date(Date.now() - 1000 * 60 * 10),
        type: 'incoming'
      },
      {
        id: '2',
        platform: 'facebook',
        caller: 'Rachel Green',
        duration: 0,
        timestamp: new Date(Date.now() - 1000 * 60 * 25),
        type: 'missed'
      },
      {
        id: '3',
        platform: 'messenger',
        caller: 'Tom Harris',
        duration: 156,
        timestamp: new Date(Date.now() - 1000 * 60 * 40),
        type: 'outgoing'
      }
    ]

    const demoSales: Sale[] = [
      {
        id: '1',
        platform: 'instagram',
        customer: '@sarah_johnson',
        amount: 149.99,
        timestamp: new Date(Date.now() - 1000 * 60 * 20),
        status: 'completed',
        product: 'Premium Package'
      },
      {
        id: '2',
        platform: 'facebook',
        customer: 'Mike Chen',
        amount: 79.99,
        timestamp: new Date(Date.now() - 1000 * 60 * 35),
        status: 'pending',
        product: 'Starter Bundle'
      },
      {
        id: '3',
        platform: 'messenger',
        customer: 'Emma Wilson',
        amount: 299.99,
        timestamp: new Date(Date.now() - 1000 * 60 * 50),
        status: 'completed',
        product: 'Enterprise Solution'
      },
      {
        id: '4',
        platform: 'instagram',
        customer: '@john_design',
        amount: 199.99,
        timestamp: new Date(Date.now() - 1000 * 60 * 65),
        status: 'completed',
        product: 'Pro Package'
      }
    ]

    setMessages(demoMessages)
    setCalls(demoCalls)
    setSales(demoSales)
  }, [])

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'instagram':
        return <Instagram className="w-4 h-4" />
      case 'facebook':
        return <Facebook className="w-4 h-4" />
      case 'messenger':
        return <MessageCircle className="w-4 h-4" />
      default:
        return null
    }
  }

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'instagram':
        return 'bg-pink-500'
      case 'facebook':
        return 'bg-blue-600'
      case 'messenger':
        return 'bg-blue-500'
      default:
        return 'bg-gray-500'
    }
  }

  const filterByPlatform = <T extends { platform: string }>(items: T[]) => {
    if (selectedPlatform === 'all') return items
    return items.filter(item => item.platform === selectedPlatform)
  }

  const generateAIResponse = (message: Message) => {
    const responses: { [key: string]: string } = {
      'pricing': 'Thank you for your interest! Our pricing starts at $79.99 for the Starter Bundle, $149.99 for Premium, and $299.99 for Enterprise. Each package includes full support and free updates. Would you like more details on any specific package?',
      'order': 'I apologize for any concern! Let me check your order status. Typically, orders ship within 2-3 business days and arrive within 5-7 days. I\'ll send you a tracking number shortly. Is there anything else I can help with?',
      'discount': 'Yes! We offer bulk discounts: 10% off for 5+ items, 15% off for 10+ items, and 20% off for 25+ items. Would you like me to prepare a custom quote for you?',
      'available': 'Yes, this item is currently in stock! We have plenty available and can ship today if you order within the next few hours. Would you like to proceed with your order?'
    }

    const content = message.content.toLowerCase()
    if (content.includes('pric')) return responses['pricing']
    if (content.includes('order') || content.includes('arrive')) return responses['order']
    if (content.includes('discount') || content.includes('bulk')) return responses['discount']
    if (content.includes('available')) return responses['available']

    return 'Thank you for reaching out! I\'ll get back to you with a detailed response shortly. Is there anything urgent I should know about?'
  }

  const handleSendReply = () => {
    if (!selectedMessage || !replyText.trim()) return

    // Update message status
    setMessages(prev => prev.map(msg =>
      msg.id === selectedMessage.id
        ? { ...msg, status: 'replied' as const }
        : msg
    ))

    setReplyText('')
    setSelectedMessage(null)
  }

  const handleAIReply = (message: Message) => {
    const aiResponse = generateAIResponse(message)
    setReplyText(aiResponse)
    setSelectedMessage(message)
  }

  const stats = {
    unreadMessages: messages.filter(m => m.status === 'unread').length,
    missedCalls: calls.filter(c => c.type === 'missed').length,
    totalSales: sales.reduce((sum, sale) => sum + sale.amount, 0),
    pendingSales: sales.filter(s => s.status === 'pending').length
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">AI Social Agent</h1>
                <p className="text-sm text-gray-500">Intelligent social media management</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setAiMode(!aiMode)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  aiMode
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Bot className="w-4 h-4" />
                  AI Mode {aiMode ? 'ON' : 'OFF'}
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Overview */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Unread Messages</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{stats.unreadMessages}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <MessageSquare className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Missed Calls</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{stats.missedCalls}</p>
              </div>
              <div className="bg-red-100 p-3 rounded-lg">
                <Phone className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Sales</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">${stats.totalSales.toFixed(2)}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Sales</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{stats.pendingSales}</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-lg">
                <TrendingUp className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          {/* Tabs */}
          <div className="border-b border-gray-200">
            <div className="flex items-center justify-between p-4">
              <nav className="flex gap-2">
                <button
                  onClick={() => setActiveTab('messages')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    activeTab === 'messages'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Messages
                  </div>
                </button>
                <button
                  onClick={() => setActiveTab('calls')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    activeTab === 'calls'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Calls
                  </div>
                </button>
                <button
                  onClick={() => setActiveTab('sales')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    activeTab === 'sales'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    Sales
                  </div>
                </button>
              </nav>

              {/* Platform Filter */}
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-500" />
                <select
                  value={selectedPlatform}
                  onChange={(e) => setSelectedPlatform(e.target.value as any)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Platforms</option>
                  <option value="instagram">Instagram</option>
                  <option value="facebook">Facebook</option>
                  <option value="messenger">Messenger</option>
                </select>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="p-6">
            {activeTab === 'messages' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Messages List */}
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Inbox</h3>
                  {filterByPlatform(messages).map((message) => (
                    <div
                      key={message.id}
                      onClick={() => setSelectedMessage(message)}
                      className={`p-4 rounded-lg border cursor-pointer transition-all ${
                        selectedMessage?.id === message.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className={`${getPlatformColor(message.platform)} p-1.5 rounded text-white`}>
                            {getPlatformIcon(message.platform)}
                          </div>
                          <span className="font-semibold text-gray-900">{message.sender}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {message.status === 'unread' && (
                            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          )}
                          {message.status === 'replied' && (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">{message.content}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {format(message.timestamp, 'MMM d, h:mm a')}
                        </span>
                        {message.aiGenerated && (
                          <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <Bot className="w-3 h-3" />
                            AI Reply
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Reply Panel */}
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  {selectedMessage ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-gray-900">Reply to {selectedMessage.sender}</h3>
                        {aiMode && (
                          <button
                            onClick={() => handleAIReply(selectedMessage)}
                            className="px-3 py-1.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm rounded-lg font-medium flex items-center gap-2 hover:shadow-lg transition-all"
                          >
                            <Bot className="w-4 h-4" />
                            Generate AI Reply
                          </button>
                        )}
                      </div>

                      <div className="bg-white p-4 rounded-lg border border-gray-200">
                        <p className="text-sm text-gray-700">{selectedMessage.content}</p>
                      </div>

                      <textarea
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Type your reply..."
                        className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      />

                      <button
                        onClick={handleSendReply}
                        disabled={!replyText.trim()}
                        className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all"
                      >
                        <Send className="w-4 h-4" />
                        Send Reply
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-full text-gray-500">
                      <div className="text-center">
                        <MessageSquare className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                        <p>Select a message to reply</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'calls' && (
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Call History</h3>
                {filterByPlatform(calls).map((call) => (
                  <div key={call.id} className="p-4 rounded-lg border border-gray-200 bg-white hover:border-gray-300 transition-all">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`${getPlatformColor(call.platform)} p-2 rounded text-white`}>
                          {getPlatformIcon(call.platform)}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{call.caller}</p>
                          <p className="text-sm text-gray-500">
                            {call.type === 'missed' ? 'Missed call' : `${Math.floor(call.duration / 60)}m ${call.duration % 60}s`}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                          call.type === 'incoming' ? 'bg-green-100 text-green-700' :
                          call.type === 'outgoing' ? 'bg-blue-100 text-blue-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          <Phone className="w-3 h-3" />
                          {call.type}
                        </span>
                        <p className="text-xs text-gray-500 mt-1">
                          {format(call.timestamp, 'MMM d, h:mm a')}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'sales' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Sales Overview</h3>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600">Total: <span className="font-bold text-gray-900">${stats.totalSales.toFixed(2)}</span></span>
                    </div>
                  </div>
                </div>
                {filterByPlatform(sales).map((sale) => (
                  <div key={sale.id} className="p-4 rounded-lg border border-gray-200 bg-white hover:border-gray-300 transition-all">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`${getPlatformColor(sale.platform)} p-2 rounded text-white`}>
                          {getPlatformIcon(sale.platform)}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{sale.customer}</p>
                          <p className="text-sm text-gray-600">{sale.product}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {format(sale.timestamp, 'MMM d, h:mm a')}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-gray-900">${sale.amount.toFixed(2)}</p>
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium mt-1 ${
                          sale.status === 'completed' ? 'bg-green-100 text-green-700' :
                          sale.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {sale.status === 'completed' ? <CheckCircle className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                          {sale.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-sm text-gray-500">
            AI Social Agent - Powered by intelligent automation
          </p>
        </div>
      </footer>
    </div>
  )
}
