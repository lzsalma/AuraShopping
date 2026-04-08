import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import { serverUrl } from "../../config";
import { addUser, removeUser, resetOrderCount } from "../redux/orebiSlice";
import Container from "../components/Container";
import Breadcrumbs from "../components/Breadcrumbs";
import {
  FaSignOutAlt,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaSave,
  FaCamera,
} from "react-icons/fa";

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userInfo = useSelector((state) => state.orebiReducer.userInfo);
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    if (!userInfo) {
      navigate("/signin");
      return;
    }
    // Initialize form data from Redux state
    setFormData({
      name: userInfo.name || "",
      email: userInfo.email || "",
      phone: userInfo.phone || "",
      address: userInfo.address || "",
    });
  }, [userInfo, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        `${serverUrl}/api/user/profile`,
        {
          name: formData.name,
          phone: formData.phone,
          address: formData.address,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        toast.success("Profile updated successfully!");
        dispatch(addUser(response.data.user));
        setIsEditing(false);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("Failed to update profile");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    dispatch(removeUser());
    dispatch(resetOrderCount());
    toast.success("Logged out successfully");
    navigate("/");
  };

  if (!userInfo) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <Container>
        <Breadcrumbs title="My Profile" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-6">
          {/* Left Column - User Card */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-sm p-6 text-center"
            >
              <div className="relative w-32 h-32 mx-auto mb-4 group">
                {userInfo.avatar ? (
                  <img
                    src={userInfo.avatar}
                    alt="Profile"
                    className="w-full h-full rounded-full object-cover border-4 border-gray-100"
                  />
                ) : (
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-gray-800 to-black text-white flex items-center justify-center text-4xl font-bold border-4 border-gray-100">
                    {userInfo.name.charAt(0).toUpperCase()}
                  </div>
                )}
                {/* Visual Camera Icon (Decoration) */}
                <div className="absolute bottom-1 right-1 bg-white p-2 rounded-full shadow-md text-gray-600">
                  <FaCamera size={14} />
                </div>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-1">
                {userInfo.name}
              </h2>
              <p className="text-gray-500 text-sm mb-6">{userInfo.email}</p>

              <div className="border-t border-gray-100 pt-6">
                <div className="flex justify-between items-center mb-4 text-sm">
                  <span className="text-gray-500">Member Since</span>
                  <span className="font-semibold text-gray-900">
                    {new Date(userInfo.createdAt || Date.now()).getFullYear()}
                  </span>
                </div>
                <div className="flex justify-between items-center mb-6 text-sm">
                  <span className="text-gray-500">Account Status</span>
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                    Active
                  </span>
                </div>

                <button
                  onClick={handleLogout}
                  className="w-full py-2.5 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors flex items-center justify-center gap-2 font-medium"
                >
                  <FaSignOutAlt />
                  Sign Out
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Details Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-sm p-6 sm:p-10"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold text-gray-900">
                  Personal Information
                </h3>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="text-sm font-medium text-primeColor hover:text-black transition-colors underline"
                >
                  {isEditing ? "Cancel" : "Edit Details"}
                </button>
              </div>

              <form onSubmit={handleUpdateProfile} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FaUser className="text-gray-400" />
                      </div>
                      <input
                        type="text"
                        name="name"
                        disabled={!isEditing}
                        value={formData.name}
                        onChange={handleChange}
                        className={`pl-10 w-full py-3 px-4 outline-none border rounded-lg transition-all ${isEditing
                            ? "border-gray-300 focus:border-black focus:ring-1 focus:ring-black bg-white"
                            : "border-transparent bg-gray-50 text-gray-600"
                          }`}
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FaEnvelope className="text-gray-400" />
                      </div>
                      <input
                        type="email"
                        disabled
                        value={formData.email}
                        className="pl-10 w-full py-3 px-4 outline-none border border-transparent bg-gray-50 text-gray-500 rounded-lg cursor-not-allowed"
                      />
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Email cannot be changed</p>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FaPhone className="text-gray-400" />
                      </div>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Add phone number"
                        disabled={!isEditing}
                        value={formData.phone}
                        onChange={handleChange}
                        className={`pl-10 w-full py-3 px-4 outline-none border rounded-lg transition-all ${isEditing
                            ? "border-gray-300 focus:border-black focus:ring-1 focus:ring-black bg-white"
                            : "border-transparent bg-gray-50 text-gray-600"
                          }`}
                      />
                    </div>
                  </div>

                  {/* Address */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Shipping Address
                    </label>
                    <div className="relative">
                      <div className="absolute top-3 left-3 pointer-events-none">
                        <FaMapMarkerAlt className="text-gray-400" />
                      </div>
                      <textarea
                        name="address"
                        rows="3"
                        placeholder="Add your address"
                        disabled={!isEditing}
                        value={formData.address}
                        onChange={handleChange}
                        className={`pl-10 w-full py-3 px-4 outline-none border rounded-lg transition-all resize-none ${isEditing
                            ? "border-gray-300 focus:border-black focus:ring-1 focus:ring-black bg-white"
                            : "border-transparent bg-gray-50 text-gray-600"
                          }`}
                      />
                    </div>
                  </div>
                </div>

                {isEditing && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-end pt-4"
                  >
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="flex items-center gap-2 bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors disabled:opacity-70"
                    >
                      {isLoading ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <FaSave />
                          Save Changes
                        </>
                      )}
                    </button>
                  </motion.div>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Profile;
