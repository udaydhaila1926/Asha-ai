'use client'

import React from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Clock, MapPin, Phone, User, CheckCircle, XCircle } from 'lucide-react'

interface AlertData {
  id: string
  name: string
  nickname: string
  village: string
  alertType: 'emergency_sos' | 'high_bp' | 'bleeding' | 'fever' | 'delivery' | 'baby_health'
  severity: 'critical' | 'high' | 'medium'
  description: string
  timeAgo: string
  phone: string
  status: 'open' | 'acknowledged' | 'resolved'
  distance?: string
  timestamp: string
  address?: string
  notes?: string[]
}

const mockAlerts: Record<string, AlertData> = {
  '1': {
    id: '1',
    name: 'Asha Devi',
    nickname: 'आशा देवी',
    village: 'भरतपुर',
    alertType: 'emergency_sos',
    severity: 'critical',
    description: 'रेड जोन बटन दबाया - तुरंत मदद चाहिए',
    timeAgo: '5 मिनट पहले',
    phone: '9876543210',
    status: 'open',
    distance: '2.1 किमी',
    timestamp: new Date().toISOString(),
    address: 'भरतपुर गांव, घर नंबर 45',
    notes: ['महिला ने रेड जोन बटन दबाया', 'तुरंत मदद की जरूरत है']
  },
  '2': {
    id: '2',
    name: 'Radha Kumari',
    nickname: 'राधा कुमारी',
    village: 'गोकुलपुर',
    alertType: 'high_bp',
    severity: 'high',
    description: 'तेज सिरदर्द और चक्कर आना, BP बढ़ा हुआ',
    timeAgo: '45 मिनट पहले',
    phone: '9876543211',
    status: 'open',
    distance: '1.5 किमी',
    timestamp: new Date().toISOString(),
    address: 'गोकुलपुर गांव, घर नंबर 12',
    notes: ['BP: 150/95', 'सिरदर्द की शिकायत', 'चक्कर आ रहे हैं']
  }
}

export default function AlertDetailPage() {

  const params = useParams()
  const router = useRouter()

  const alertId = params.id as string
  const alertData = mockAlerts[alertId]

  if (!alertData) {
    return (
      <div className="max-w-md mx-auto p-4 space-y-4">

        <div className="flex items-center justify-between py-4">
          <Link href="/alerts">
            <Button variant="ghost">
              <ArrowLeft className="w-5 h-5 mr-2"/>
              वापस
            </Button>
          </Link>
          <h1 className="text-xl font-bold">अलर्ट नहीं मिला</h1>
          <div/>
        </div>

        <Card>
          <CardContent className="p-8 text-center">
            <XCircle className="w-16 h-16 text-gray-400 mx-auto mb-4"/>

            <h3 className="text-lg font-semibold mb-2">
              अलर्ट नहीं मिला
            </h3>

            <p className="text-gray-500 mb-4">
              यह अलर्ट मौजूद नहीं है या हटा दिया गया है।
            </p>

            <Link href="/alerts">
              <Button className="bg-emerald-500 text-white">
                सभी अलर्ट देखें
              </Button>
            </Link>
          </CardContent>
        </Card>

      </div>
    )
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500 text-white'
      case 'high': return 'bg-orange-500 text-white'
      case 'medium': return 'bg-yellow-500 text-white'
      default: return 'bg-gray-500 text-white'
    }
  }

  const getAlertTypeIcon = (type: string) => {
    switch (type) {
      case 'emergency_sos': return '🆘'
      case 'high_bp': return '🩺'
      case 'bleeding': return '🩸'
      case 'fever': return '🤒'
      case 'delivery': return '👶'
      case 'baby_health': return '🍼'
      default: return '📋'
    }
  }

  const getAlertTypeText = (type: string) => {
    switch (type) {
      case 'emergency_sos': return 'आपातकालीन SOS'
      case 'high_bp': return 'उच्च रक्तचाप'
      case 'bleeding': return 'रक्तस्राव'
      case 'fever': return 'बुखार'
      case 'delivery': return 'प्रसव'
      case 'baby_health': return 'बच्चे की सेहत'
      default: return type
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'open': return '🔴 खुला'
      case 'acknowledged': return '🟡 स्वीकार किया'
      case 'resolved': return '✅ हल हुआ'
      default: return status
    }
  }

  const handleAcknowledge = () => {
    window.alert('अलर्ट को स्वीकार किया गया')
    router.push('/alerts')
  }

  const handleResolve = () => {
    window.alert('अलर्ट को हल किया गया')
    router.push('/alerts')
  }

  return (

    <div className="max-w-md mx-auto p-4 space-y-4">

      {/* Header */}

      <div className="flex items-center justify-between py-4">

        <Link href="/alerts">
          <Button variant="ghost">
            <ArrowLeft className="w-5 h-5 mr-2"/>
            वापस
          </Button>
        </Link>

        <h1 className="text-xl font-bold">
          अलर्ट विवरण
        </h1>

        <div/>

      </div>


      {/* Patient Card */}

      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>

        <Card className="border-l-4 border-red-500">

          <CardContent className="p-4">

            <div className="flex justify-between items-start">

              <div className="flex gap-3 items-center">

                <div className="w-12 h-12 rounded-full border flex items-center justify-center">

                  <User className="w-6 h-6"/>

                </div>

                <div>

                  <div className="font-bold text-lg">
                    {alertData.nickname}
                  </div>

                  <div className="text-sm text-gray-600">
                    {alertData.name}
                  </div>

                </div>

              </div>

              <Badge className={getSeverityColor(alertData.severity)}>
                {alertData.severity}
              </Badge>

            </div>


            <div className="mt-3 space-y-1 text-sm text-gray-600">

              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4"/>
                {alertData.village}
              </div>

              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4"/>
                {alertData.timeAgo}
              </div>

            </div>

          </CardContent>

        </Card>

      </motion.div>


      {/* Alert description */}

      <Card>

        <CardHeader>

          <CardTitle>

            {getAlertTypeIcon(alertData.alertType)} {getAlertTypeText(alertData.alertType)}

          </CardTitle>

        </CardHeader>

        <CardContent>

          <div className="bg-gray-50 p-4 rounded">

            {alertData.description}

          </div>

        </CardContent>

      </Card>


      {/* Contact */}

      <Card>

        <CardHeader>
          <CardTitle>संपर्क जानकारी</CardTitle>
        </CardHeader>

        <CardContent>

          <div className="flex justify-between items-center">

            <div className="flex items-center gap-2">

              <Phone className="w-5 h-5"/>

              {alertData.phone}

            </div>

            <a href={`tel:${alertData.phone}`}>

              <Button className="bg-emerald-500 text-white">

                कॉल करें

              </Button>

            </a>

          </div>

        </CardContent>

      </Card>


      {/* Status */}

      <Card>

        <CardContent className="p-4 flex justify-between">

          <div>

            <div className="text-sm text-gray-600">
              वर्तमान स्थिति
            </div>

            <Badge variant="outline">
              {getStatusText(alertData.status)}
            </Badge>

          </div>

        </CardContent>

      </Card>


      {/* Actions */}

      {alertData.status === 'open' && (

        <Button
          onClick={handleAcknowledge}
          className="w-full bg-yellow-500 text-white py-6"
        >

          <CheckCircle className="w-5 h-5 mr-2"/>

          अलर्ट स्वीकार करें

        </Button>

      )}


      {alertData.status === 'acknowledged' && (

        <Button
          onClick={handleResolve}
          className="w-full bg-green-500 text-white py-6"
        >

          <CheckCircle className="w-5 h-5 mr-2"/>

          अलर्ट हल करें

        </Button>

      )}

    </div>

  )

}