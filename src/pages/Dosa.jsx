import Pagefirst from "../component/Pagefirst";
import Pagesecond from "../component/Pagesecond";

export default function Dosa() {
  return (
    <>
  <div id="dosapage" style={{backgroundColor:"black",color:"yellow",height:"100vh",width:"100vw"}}>
  <Pagefirst
    url="/dosa/1.png"
    title1="South Indian Perfection"
    title2="Golden, Crispy & Deliciously Authentic"
    para="Enjoy freshly prepared dosas served with flavorful chutneys and aromatic sambar, delivering the true taste of South Indian cuisine."
  />
</div>

<div id="dosapage" style={{backgroundColor:"black",color:"yellow",height:"100vh",width:"100vw"}}>
  <Pagesecond
    url="/dosa/2.png"
    title1="Tradition In Every Bite"
    title2="Freshly Crafted, Perfectly Served"
    para="Made from authentic recipes and quality ingredients, our dosas offer a crispy texture and unforgettable flavor experience."
  />
</div>
    </>
  )
}
