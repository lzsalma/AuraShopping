import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumbs from "../components/Breadcrumbs";
import Container from "../components/Container";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FaEnvelope, FaPen, FaPaperPlane } from "react-icons/fa";

const Contact = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errEmail, setErrEmail] = useState("");
  const [errMessage, setErrMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleEmail = (e) => {
    setEmail(e.target.value);
    setErrEmail("");
  };

  const handleMessage = (e) => {
    setMessage(e.target.value);
    setErrMessage("");
  };

  const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (!email) {
      setErrEmail("Enter your email");
      setIsLoading(false);
      return;
    }

    if (!validateEmail(email)) {
      setErrEmail("Enter a valid email");
      setIsLoading(false);
      return;
    }

    if (!message) {
      setErrMessage("Enter your message");
      setIsLoading(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      toast.success("Message sent successfully!");
      setEmail("");
      setMessage("");
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="w-full">
      <div className="w-full bg-gray-100 py-10">
        <Container>
          <Breadcrumbs title="Contact" />
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden mt-10">
            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Left Side - Info */}
              <div className="bg-gradient-to-br from-primary to-primaryDark p-10 text-white flex flex-col justify-between">
                <div>
                  <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
                  <p className="text-gray-300 mb-8 leading-relaxed">
                    We'd love to hear from you. Whether you have a question about our products,
                    orders, or just want to say hello, we're here to help.
                  </p>

                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                        <FaEnvelope className="text-lg" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Email Us</h3>
                        <p className="text-gray-300">support@aurashopping.com</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-12">
                  <p className="text-sm text-gray-400">
                    Operating Hours:<br />
                    Mon - Fri: 9:00 AM - 6:00 PM<br />
                    Sat: 10:00 AM - 4:00 PM
                  </p>
                </div>
              </div>

              {/* Right Side - Form */}
              <div className="p-10 bg-white">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FaEnvelope className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        onChange={handleEmail}
                        value={email}
                        className={`block w-full pl-10 pr-3 py-3 border ${errEmail ? "border-red-300" : "border-gray-300"
                          } rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors`}
                        placeholder="your@email.com"
                        type="email"
                      />
                    </div>
                    {errEmail && (
                      <p className="mt-2 text-sm text-red-600 font-medium">
                        {errEmail}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message
                    </label>
                    <div className="relative">
                      <div className="absolute top-3 left-3 pointer-events-none">
                        <FaPen className="h-4 w-4 text-gray-400" />
                      </div>
                      <textarea
                        onChange={handleMessage}
                        value={message}
                        className={`block w-full pl-10 pr-3 py-3 border ${errMessage ? "border-red-300" : "border-gray-300"
                          } rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors min-h-[150px] resize-none`}
                        placeholder="How can we help you?"
                      />
                    </div>
                    {errMessage && (
                      <p className="mt-2 text-sm text-red-600 font-medium">
                        {errMessage}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-primary hover:bg-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Sending...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        Send Message
                        <FaPaperPlane className="text-xs" />
                      </div>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default Contact;
