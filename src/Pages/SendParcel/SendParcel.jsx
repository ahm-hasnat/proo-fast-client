import React from "react";
import { useForm } from "react-hook-form";

const SendParcel = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const parcelType = watch("type");

  const onSubmit = (data) => {
    console.log(data); 
  };

  return (
    <section className=" py-16 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Add Parcel</h2>
        <p className="text-lg text-gray-600 mb-8">Enter your parcel details</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
          {/* Parcel Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Parcel Type */}
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value="document"
                  {...register("type", { required: true })}
                  className="radio radio-success"
                  defaultChecked
                />
                <span className="text-gray-700 font-medium">Document</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value="non-document"
                  {...register("type", { required: true })}
                  className="radio radio-success"
                />
                <span className="text-gray-700 font-medium">Not-Document</span>
              </label>
            </div>

            {/* Parcel Fields */}
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                {...register("title", { required: true })}
                placeholder="Parcel Name"
                className="input input-bordered w-full"
              />

              {parcelType === "non-document" && (
                <input
                  type="number"
                  {...register("weight")}
                  placeholder="Parcel Weight (KG)"
                  className="input input-bordered w-full"
                />
              )}
            </div>
          </div>

          {/* Sender & Receiver Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Sender */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Sender Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  {...register("senderName", { required: true })}
                  placeholder="Sender Name"
                  className="input input-bordered w-full"
                />
                <select
                  {...register("senderWarehouse", { required: true })}
                  className="select select-bordered w-full"
                >
                  <option value="">Select Warehouse</option>
                  <option value="wh1">Warehouse 1</option>
                  <option value="wh2">Warehouse 2</option>
                </select>
                <input
                  type="text"
                  {...register("senderAddress", { required: true })}
                  placeholder="Address"
                  className="input input-bordered w-full"
                />
                <input
                  type="text"
                  {...register("senderContact", { required: true })}
                  placeholder="Sender Contact No"
                  className="input input-bordered w-full"
                />
                <select
                  {...register("senderRegion", { required: true })}
                  className="select select-bordered w-full col-span-2"
                >
                  <option value="">Select Region</option>
                  <option value="north">North</option>
                  <option value="south">South</option>
                </select>
                <textarea
                  {...register("pickupInstruction", { required: true })}
                  placeholder="Pickup Instruction"
                  className="textarea textarea-bordered w-full col-span-2"
                />
              </div>
            </div>

            {/* Receiver */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Receiver Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  {...register("receiverName", { required: true })}
                  placeholder="Receiver Name"
                  className="input input-bordered w-full"
                />
                <select
                  {...register("receiverWarehouse", { required: true })}
                  className="select select-bordered w-full"
                >
                  <option value="">Select Warehouse</option>
                  <option value="wh1">Warehouse 1</option>
                  <option value="wh2">Warehouse 2</option>
                </select>
                <input
                  type="text"
                  {...register("receiverAddress", { required: true })}
                  placeholder="Receiver Address"
                  className="input input-bordered w-full"
                />
                <input
                  type="text"
                  {...register("receiverContact", { required: true })}
                  placeholder="Receiver Contact No"
                  className="input input-bordered w-full"
                />
                <select
                  {...register("receiverRegion", { required: true })}
                  className="select select-bordered w-full col-span-2"
                >
                  <option value="">Select Region</option>
                  <option value="north">North</option>
                  <option value="south">South</option>
                </select>
                <textarea
                  {...register("deliveryInstruction", { required: true })}
                  placeholder="Delivery Instruction"
                  className="textarea textarea-bordered w-full col-span-2"
                />
              </div>
            </div>
          </div>

          {/* Note */}
          <p className="text-sm text-gray-500">
            * PickUp Time 4pm–7pm Approx.
          </p>

          {/* Submit */}
          <div>
            <button type="submit" className="btn bg-lime-400 hover:bg-lime-500 text-black px-8">
              Proceed to Confirm Booking
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default SendParcel;
