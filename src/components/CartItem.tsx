export default function CartItem({
  name = "",
  type = "",
  color = "",
  qty = 0,
}) {
  return (
    <div className="relative flex items-center justify-between w-full gap-2 h-[10vh] py-1 ps-2 pe-6 border rounded-lg">
      <div className="size-[18vw] bg-cred rounded-lg"></div>
      <div className="flex flex-col justify-center h-full w-[30vw] ps-1">
        <p className="text-[2vh]">{name}</p>
        <p className="text-[2vh]">{type}</p>
        <p className="text-[2vh]">{color}</p>
      </div>
      <div className="flex items-center w-[24vw] justify-between h-full gap-2.5 rounded-lg">
        <button className="size-[7vw] rounded-full bg-cyellow">-</button>
        <p className="font-bold text-[2.5vh]">{qty}</p>
        <button className="size-[7vw] rounded-full bg-cyellow">+</button>
      </div>
      <div className="absolute -right-4 -top-3 size-[8vw] bg-cred" />
    </div>
  );
}
