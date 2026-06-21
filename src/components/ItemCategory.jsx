import { CDN_URL } from "../utils/constatData";

const ItemCategory = ({ items }) => {
  console.log(items);

  return (
    <div>
      {items.map((item) => (
        <div className="mb-5 border-b-2 rounded-2xl p-3 flex justify-between" key={item.card.info.id}>
          <div className="text w-9/12">
            <h2 className="font-semibold">{item.card.info.name}</h2>
            <p>₹{item?.card?.info?.price ? item?.card?.info?.price / 100 : item?.card?.info?.defaultPrice / 100}</p>
            <p className="text-sm text-gray-500">{item?.card?.info?.description}</p>
          </div>
          <div className="img-btn w-2/12">
            <img className="rounded-2xl " src={CDN_URL + item.card.info.imageId} />
          </div>
        </div>
      ))}
    </div>
  )
}

export default ItemCategory