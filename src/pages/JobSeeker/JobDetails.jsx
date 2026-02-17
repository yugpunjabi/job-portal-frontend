import {
  MapPin,
  DollarSign,
  Building2,
  Clock,
  Users,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useParams } from "react-router-dom";
import axiosInstance from "../../utils/axiosinstance";
import { API_PATHS } from "../../utils/apiPaths";
import { useEffect, useState } from "react";
import Navbar from "../../components/layout/Navbar";
import moment from "moment";
import StatusBadge from "../../components/StatusBadge";
import toast from "react-hot-toast";

const JobDetails = () => {
  const { user } = useAuth();
  const { jobId } = useParams();

  const [jobDetails, setJobDetails] = useState(null);

  const getJobDetailsById = async () => {
    try {
      const response = await axiosInstance.get(
        API_PATHS.JOBS.GET_JOB_BY_ID(jobId),
        {
          params: { userId: user?._id || null },
        }
      );
      setJobDetails(response.data);
    } catch (error) {
      console.error("Error fetching job details:", error);
    }
  };

  const applyToJob = async () => {
    try {
      if (jobId) {
        await axiosInstance.post(
          API_PATHS.APPLICATIONS.APPLY_TO_JOB(jobId)
        );
        toast.success("Applied to job successfully!");
        getJobDetailsById();
      }
    } catch (err) {
      console.log("Error:", err);
      const errorMsg = err?.response?.data?.message;
      toast.error(errorMsg || "Something went wrong! Try again later");
    }
  };

  useEffect(() => {
    if (jobId && user) {
      getJobDetailsById();
    }
  }, [jobId, user]);

  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 min-h-screen">
      <Navbar />

      <div className="container mx-auto pt-24 px-4">
        {jobDetails && (
          <div className="bg-white p-6 rounded-lg shadow-sm space-y-8">

            {/* Hero Section */}
            <div className="pb-8 border-b border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                {jobDetails?.company?.companyLogo ? (
                  <img
                    src={jobDetails.company.companyLogo}
                    alt="Company Logo"
                    className="h-20 w-20 object-cover rounded-2xl border shadow"
                  />
                ) : (
                  <div className="h-20 w-20 bg-gray-50 border-2 border-gray-200 rounded-2xl flex items-center justify-center">
                    <Building2 className="h-8 w-8 text-gray-400" />
                  </div>
                )}

                <div className="flex-1">
                  <h1 className="text-xl font-semibold text-gray-900">
                    {jobDetails.title}
                  </h1>

                  <div className="flex items-center space-x-2 text-gray-600 mt-2">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm font-medium">
                      {jobDetails.location}
                    </span>
                  </div>
                </div>

                {jobDetails?.applicationStatus ? (
                  <StatusBadge status={jobDetails.applicationStatus} />
                ) : (
                  <button
                    className="bg-blue-600 text-white px-6 py-2.5 rounded-xl hover:bg-blue-700 transition-all duration-200 font-semibold"
                    onClick={applyToJob}
                  >
                    Apply Now
                  </button>
                )}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-blue-50 text-sm text-blue-700 font-semibold rounded-full border border-blue-200">
                  {jobDetails.category}
                </span>

                <span className="px-4 py-2 text-sm bg-purple-50 text-purple-700 font-semibold rounded-full border border-purple-200">
                  {jobDetails.type}
                </span>

                <div className="flex items-center space-x-1 px-4 py-2 bg-gray-50 text-sm text-gray-700 font-semibold rounded-full border border-gray-200">
                  <Clock className="h-4 w-4" />
                  <span>
                    {jobDetails.createdAt
                      ? moment(jobDetails.createdAt).format("Do MMM YYYY")
                      : "N/A"}
                  </span>
                </div>
              </div>
            </div>

            {/* Salary Section */}
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 p-6 rounded-2xl">
              <div className="flex items-center gap-3">
                <DollarSign className="h-6 w-6 text-emerald-600" />
                <div>
                  <p className="text-sm text-gray-600">Salary</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {jobDetails.salary || "Not Disclosed"}
                  </p>
                </div>
              </div>
            </div>

            {/* Job Description */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">
                About This Role
              </h3>
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-6">
                <div className="text-sm text-gray-700 whitespace-pre-wrap">
                  {jobDetails.description}
                </div>
              </div>
            </div>

            {/* Requirements */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">
                What We're Looking For
              </h3>
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-6">
                <div className="text-sm text-gray-700 whitespace-pre-wrap">
                  {jobDetails.requirements}
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default JobDetails;
