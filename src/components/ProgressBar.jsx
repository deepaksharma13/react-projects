import React, { useEffect, useState } from "react";

function ProgressBar() {
  const [progress, setProgress] = useState(10);
//   progress Bar with button Inc

//   const handleInc = (pro) => {
//     setProgress((prev) => Math.min(prev + pro,100));
//   };
  const getBarColor = ()=>{
    if (progress >= 80) return "green";
        if (progress >= 40) return "orange";
        return "red";
  }
  //   progress Bar with autoIncrease
  useEffect(()=>{
       const interval = setInterval(()=>{
               setProgress((prev)=> {
                if(prev < 100){
                   return prev +1;
                }else{
                    clearInterval(interval)
                    return prev;
                }
               });
       },100)
       return ()=> clearInterval(interval)
  },[])
  return (
    <>
      <div className="border mb-0 rounded">
        <div
          className={`h-6 rounded text-center transition-all`}
          style={{ width: `${progress}%` , backgroundColor: getBarColor() }}
        >
          {progress}%
        </div>
      </div>
      <button className="cursor-pointer" onClick={() => handleInc(10)}>Inc</button>
    </>
  );
}

export default ProgressBar;
