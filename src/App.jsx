import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";

const App = () => {
  const [num, setNum] = useState(10);
  const [type, setType] = useState("linear");
  const [gradients, setGradient] = useState([]);

  // to collect data as we want we need to set the gradient ->
  // so we need useEffect method

  const getHexColorCode = () => {
    //alert("oh yeah")
    const rgb = 255 * 255 * 255;
    const randomRGB = Math.random() * rgb;

    // we use Math class with floor method to ensure the velue will be integer type
    const intRandomRGB = Math.floor(randomRGB);
    console.log("Integer RGB number = ", intRandomRGB);

    // this make sure to convert integer randomRGB to HEX
    const hexCode = intRandomRGB.toString(16);

    console.log("HEX code of RGB = ", hexCode);

    // what if the number we get as HEX code is not as expected
    // for that we use padStart (target number, "if target value is not filled then add this number in front")
    const colorHex = hexCode.padStart(6, "0");

    console.log("expected HEX color = ", colorHex);

    // return we use this to get the element where we intriget
    // to connect with the element we use `#` and add string and dynamic

    return `#${colorHex}`;
  };
  // we create a function called generateGradient
  const generateGradient = () => {
    // here we use our logic to set how many time the color gradient will be generated
    console.log("gradient generate here as much as we want");

    // lets use for loop
    // in side loop you cant update state

    const colors = [];
    // to use array cause everytime loop start the element will be in seperated poisition [(loop1), (loop2),....]

    for (let i = 0; i < num; i++) {
      console.log("Color gradient");
      // to get different color gradient as linear-gradient(degree, color1, color2)
      const color1 = getHexColorCode();
      const color2 = getHexColorCode();
      const deg = Math.floor(Math.random() * 360);

      console.log(i + 1, deg, color1, color2);

      const degString = `${deg}deg`;
      if(type === "linear"){
        colors.push({
        gradients: `linear-gradient(${degString}, ${color1}, ${color2})`,
        // to copy css property we use css 
        css : `background: ' linear-gradient(${degString}, ${color1}, ${color2})'`,
      });
      }
      else{
          colors.push({
        gradients: `radial-gradient(circle, ${color1}, ${color2})`,
        // to copy css property we use css 
        css : `background: ' radial-gradient(circle, ${color1}, ${color2})'`,
      });
      }
      
    }

    console.log(colors);

    // here the game start
    setGradient(colors);
  };
  const onCopy = (css) =>{
    // to copy the css property from the element 
    navigator.clipboard.writeText(css)
    toast.success("Gradient code copied! ", {position:'bottom-center'})
    console.log(css)

  }

  useEffect(() => {
    generateGradient();
  }, [num, type]);

  return (
    <div className="min-h-screen bg-gray-300 py-12">
      <div className="w-9/12 mx-auto space-y-8">
        <div className="flex justify-between">
          <h1 className="text-3xl font-bold">
            Unlimited Gradient - {num} {type}
          </h1>

          <div className="flex gap-5">
            <input
              className="border bordered-slate-300 bg-white rounded-lg w-[150px] p-2"
              value={num}
              onChange={(e) => setNum(Number(e.target.value))}
            />

            <select
              value={type}
              className="border bordered-slate-300 bg-white rounded-lg w-[100px] p-2"
              onChange={(e) => setType(e.target.value)}
            >
              <option value="linear">Linear</option>
              <option value="radial">Radial</option>
            </select>
            <button className="px-16 py-2 bg-amber-600 text-white rounded font-normal hover:bg-amber-700 hover:font-light" onClick={generateGradient}>Generate</button>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-5">
          {gradients.map((item, index) => (
            
            <div
            key = {index}
              className="h-[180px]  rounded-xl relative"
              style={{
                //background: getHexColorCode(),
                // cause loop is running and storing into item and index is uniquely different number everytime
                // gradients is a property which we have created on above which collect all the gradient  
                background: item.gradients,
              }}
            >
              <button onClick={() => onCopy(item.css)} className="bg-black/40 hover:bg-black text-white rounded absolute bottom-3 right-3 text-[10px] py-1 px-2">
                COPY
              </button>
            </div>
          ))}
        </div>
      </div>
      <ToastContainer/>

    </div>
  );
};

export default App;
