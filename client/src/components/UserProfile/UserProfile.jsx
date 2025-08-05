import React, { useEffect } from "react";
import RootLayout from "../RootLayout/RootLayout";
import AuthStore from "../../hooks/useAuthStore";

const UserProfile = () => {
  const { ProfileForm, ProfileFormChange, getUserProfile, getProfileSave } = AuthStore();
//   let userData = userProfile && userProfile.length > 0 ? userProfile[0] : null;
 
  useEffect(() => {
          (async ()=>{
              await getUserProfile()
          })()
      }, [getUserProfile]);

      const Save = async () => {
        await getProfileSave(ProfileForm);
        await getUserProfile();
      }

  return (
    <>
      <RootLayout>
        <div className="max-w-7xl mx-auto mt-10 px-4 sm:px-6 lg:px-8 mb-10">
          <div className="bg-white p-8 rounded-2xl shadow-md">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Customer Details
            </h2>
            <hr className="mb-6" />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Customer Name
                </label>
                <input
                  type="text"
                  value={ProfileForm?.cus_name || ""} onChange={(e)=>{ProfileFormChange('cus_name',e.target.value)}} 
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Customer Phone
                </label>
                <input
                  type="text"
                  value={ProfileForm?.cus_phone || ""} onChange={(e)=>{ProfileFormChange('cus_phone',e.target.value)}}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Customer Fax
                </label>
                <input
                  type="text"
                  value={ProfileForm?.cus_fax || ""} onChange={(e)=>{ProfileFormChange('cus_fax',e.target.value)}}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Customer Country
                </label>
                <input
                  type="text"
                  value={ProfileForm?.cus_country || ""} onChange={(e)=>{ProfileFormChange('cus_country',e.target.value)}} 
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Customer City
                </label>
                <input
                  type="text"
                  value={ProfileForm?.cus_city || ""} onChange={(e)=>{ProfileFormChange('cus_city',e.target.value)}}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Customer State
                </label>
                <input
                  type="text"
                  value={ProfileForm?.cus_state || ""} onChange={(e)=>{ProfileFormChange('cus_state',e.target.value)}}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Customer Post Code
                </label>
                <input
                  type="text"
                  value={ProfileForm?.cus_postcode || ""} onChange={(e)=>{ProfileFormChange('cus_postcode',e.target.value)}}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Customer Address
                </label>
                <input
                  type="text"
                  value={ProfileForm?.cus_add || ""} onChange={(e)=>{ProfileFormChange('cus_add',e.target.value)}} 
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
                />
              </div>
            </div>

            <h2 className="text-lg font-semibold text-gray-800 mt-10 mb-4">
              Shipping Details
            </h2>
            <hr className="mb-6" />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Shipping Name
                </label>
                <input
                  type="text"
                  value={ProfileForm?.ship_name || ""} onChange={(e)=>{ProfileFormChange('ship_name',e.target.value)}}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Shipping Phone
                </label>
                <input
                  type="text"
                  value={ProfileForm?.ship_phone || ""} onChange={(e)=>{ProfileFormChange('ship_phone',e.target.value)}}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Shipping Country
                </label>
                <input
                  type="text"
                  value={ProfileForm?.ship_country || ""} onChange={(e)=>{ProfileFormChange('ship_country',e.target.value)}}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Shipping City
                </label>
                <input
                  type="text"
                  value={ProfileForm?.ship_city || ""} onChange={(e)=>{ProfileFormChange('ship_city',e.target.value)}}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Shipping State
                </label>
                <input
                  type="text"
                  value={ProfileForm?.ship_state || ""} onChange={(e)=>{ProfileFormChange('ship_state',e.target.value)}}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Shipping Post Code
                </label>
                <input
                  type="text"
                  value={ProfileForm?.ship_postcode || ""} onChange={(e)=>{ProfileFormChange('ship_postcode',e.target.value)}}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Shipping Address
                </label>
                <input
                  type="text"
                  value={ProfileForm?.ship_add || ""} onChange={(e)=>{ProfileFormChange('ship_add',e.target.value)}}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
                />
              </div>
            </div>

            <div className="mt-8">
              <button onClick={Save} className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-all">
                Save
              </button>
            </div>
          </div>
        </div>
      </RootLayout>
    </>
  );
};

export default UserProfile;
