import { useState } from "react";

export default function Shipping() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [province, setProvince] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");

  return (
    <div className="relative bg-cwhite h-screen w-screen pt-[3vh] px-[8vw]">
      <div className="flex w-full justify-center">
        <h1 className="text-cblack font-bold text-[5vh] text-center">
          Pengiriman
        </h1>
      </div>
      <form className="space-y-4 w-[80vw]">
        <div className="relative w-full h-[8vh]">
          <label className="absolute left-[2vw] top-0 text-[2vh] bg-cwhite w-[33vw] px-[1vw] text-cblack text-center z-10">
            Nama Penerima
          </label>
          <input
            className="absolute left-0 top-[1.5vh] px-[5vw] w-full h-[6vh] text-[2vh] font-semibold bg-cwhite border border-cblack focus:border-cred text-cblack rounded-lg py-2 outline-none transition"
            placeholder="Penerima"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="relative w-full h-[8vh]">
          <label className="absolute left-[2vw] top-0 text-[2vh] bg-cwhite px-[1vw] w-[16vw] text-cblack text-center z-10">
            Alamat
          </label>
          <textarea
            className="absolute left-0 top-[1.5vh] px-[5vw] py-[3vw] text-[2vh] w-full h-[40vw] bg-cwhite border border-cblack focus:border-cred text-cblack rounded-lg outline-none transition align-text-top"
            placeholder="Isi hingga kecamatan, kelurahan"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
        </div>
      </form>
    </div>
  );
}
