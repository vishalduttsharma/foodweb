export default function Cardlist() {
  let data = [
  {
    id: 1,
    name: "Burger",
    price: 120,
    image: "https://source.unsplash.com/400x300/?burger"
  },
  {
    id: 2,
    name: "Pizza",
    price: 250,
    image: "https://source.unsplash.com/400x300/?pizza"
  },
  {
    id: 3,
    name: "Pasta",
    price: 180,
    image: "https://source.unsplash.com/400x300/?pasta"
  },
  {
    id: 4,
    name: "Sandwich",
    price: 90,
    image: "https://source.unsplash.com/400x300/?sandwich"
  },
  {
    id: 5,
    name: "Biryani",
    price: 220,
    image: "https://source.unsplash.com/400x300/?biryani"
  },
  {
    id: 6,
    name: "Momos",
    price: 100,
    image: "https://source.unsplash.com/400x300/?momos"
  },
  {
    id: 7,
    name: "Ice Cream",
    price: 80,
    image: "https://source.unsplash.com/400x300/?icecream"
  },
  {
    id: 8,
    name: "French Fries",
    price: 70,
    image: "https://source.unsplash.com/400x300/?fries"
  },
  {
    id: 9,
    name: "Noodles",
    price: 150,
    image: "https://source.unsplash.com/400x300/?noodles"
  },
  {
    id: 10,
    name: "Salad",
    price: 110,
    image: "https://source.unsplash.com/400x300/?salad"
  },
  {
    id: 11,
    name: "Dosa",
    price: 130,
    image: "https://source.unsplash.com/400x300/?dosa"
  },
  {
    id: 12,
    name: "Cake",
    price: 200,
    image: "https://source.unsplash.com/400x300/?cake"
  }
]
  return (
   <>
   
<div className="container" >
   <div className="row">
     {data.map((iteam)=>{
 return <div className="col-12 col-sm-6 col-md-4 col-lg-3 col-xl-2 col-xxl-1 m-2" >
 <div className="card" >
  <img src="/pasta/2.png"  className="card-img-top  " alt="..." />
  <div className="card-body">
    <h5 className="card-title ">{iteam.name}</h5>
    <h5 className="card-title">&#8377;<del>{ iteam.price}</del>  60 <sup>50off%</sup> </h5>
    <a href="#" className="btn btn-dark text-warning">ORDER NOW</a>
  </div>
</div>
</div>
    })}
   </div>
</div>
   </>
  )
}
