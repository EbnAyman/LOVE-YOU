export default function Gallery() {

  const images = [
    "/images/1.jpg",
    "/images/2.jpg",
    "/images/3.jpg",
    "/images/4.jpg",
    "/images/5.jpg",
    "/images/6.jpg",
    "/images/7.jpg",
  ];

  return (
    <div style={{
      marginTop:50,
      display:"grid",
      gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",
      gap:25
    }}>
      {images.map((img,i)=>(
        <img
          key={i}
          src={img}
          style={{
            width:"100%",
            borderRadius:25,
            transition:"0.4s",
            cursor:"pointer"
          }}
          onMouseOver={(e)=> e.currentTarget.style.transform="scale(1.05)"}
          onMouseOut={(e)=> e.currentTarget.style.transform="scale(1)"}
        />
      ))}
    </div>
  );
}
