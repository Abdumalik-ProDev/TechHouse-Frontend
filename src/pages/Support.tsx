import React, { useState } from 'react';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Mail, MessageCircle, Phone } from 'lucide-react';
export function Support() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };
  return (
    <div className="pt-32 pb-24 px-6 md:px-8 max-w-7xl mx-auto animate-fade-in">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">
          We're here to help.
        </h1>
        <p className="text-xl text-gray-500 font-light">
          Get in touch with our support team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1 space-y-6">
          <div className="p-8 bg-gray-50 rounded-3xl space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Contact Channels
            </h3>

            <div className="flex items-center space-x-4 text-gray-600">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                <Mail className="w-5 h-5 text-blue-600" />
              </div>
              <span>support@techhouse.com</span>
            </div>

            <div className="flex items-center space-x-4 text-gray-600">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                <Phone className="w-5 h-5 text-blue-600" />
              </div>
              <span>+1 (888) 123-4567</span>
            </div>

            <div className="flex items-center space-x-4 text-gray-600">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                <MessageCircle className="w-5 h-5 text-blue-600" />
              </div>
              <span>Live Chat (9am - 5pm EST)</span>
            </div>
          </div>

          <div className="p-8 bg-blue-600 rounded-3xl text-white">
            <h3 className="text-lg font-semibold mb-4">FAQ</h3>
            <p className="text-blue-100 mb-6">
              Find quick answers to common questions about shipping, returns,
              and warranties.
            </p>
            <Button
              variant="secondary"
              className="w-full bg-white text-blue-600 hover:bg-blue-50">

              Visit Help Center
            </Button>
          </div>
        </div>

        <div className="lg:col-span-2">
          {submitted ?
          <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-green-50 rounded-3xl border border-green-100">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-medium text-gray-900 mb-2">
                Message Sent!
              </h3>
              <p className="text-gray-600">
                We'll get back to you within 24 hours.
              </p>
              <Button
              onClick={() => setSubmitted(false)}
              variant="outline"
              className="mt-8">

                Send another message
              </Button>
            </div> :

          <form
            onSubmit={handleSubmit}
            className="space-y-6 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Name" placeholder="John Doe" required />
                <Input
                label="Email"
                type="email"
                placeholder="john@example.com"
                required />

              </div>
              <Input label="Subject" placeholder="How can we help?" required />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-blue-600 focus:outline-none transition-all duration-300 placeholder:text-gray-400 min-h-[150px] resize-none"
                placeholder="Tell us more about your inquiry..."
                required />

              </div>
              <Button type="submit" className="w-full" isLoading={isSubmitting}>
                Send Message
              </Button>
            </form>
          }
        </div>
      </div>
    </div>);

}