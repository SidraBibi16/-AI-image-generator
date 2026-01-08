import React, { useContext, useState } from 'react';
import { assets } from '../assets/assets';
import { motion } from 'motion/react';
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';

const Result = () => {
  const [image, setImage] = useState(assets.sample_img_1);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState('');
  const { generateImage } = useContext(AppContext);

  const onSubmithandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (input) {
      const image = await generateImage(input); // ✅ await here
      if (image) {
        setIsImageLoaded(true);
        setImage(image);
      }
    } else {
      toast.error("Please enter a prompt!");
    }

    setLoading(false);
  };

  return (
    <motion.form
      onSubmit={onSubmithandler}
      className="flex flex-col justify-center items-center min-h-[90vh]"
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <div>
        <div className="relative">
          <img src={image} alt="" className="rounded max-w-sm" />
          <span
            className={`absolute bottom-0 left-0 h-1 bg-blue-500 ${
              loading ? 'w-full transition-all duration-[10s]' : 'w-0'
            }`}
          />
        </div>
        <p className={!loading ? 'hidden' : 'text-gray-600'}>Loading.....</p>
      </div>

      {!isImageLoaded && (
        <div className="flex w-full text-white bg-neutral-500 max-w-xl mt-10 rounded-full p-0.5 text-sm">
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            className="flex-1 bg-transparent placeholder-color outline-none ml-8 max-sm:w-20"
            type="text"
            placeholder="Describe what you want to generate"
          />
          <button
            type="submit"
            className="bg-zinc-900 px-10 sm:px-16 py-3 rounded-full"
          >
            Generate
          </button>
        </div>
      )}

      {isImageLoaded && (
        <div className="flex gap-2 flex-wrap justify-center text-white text-sm mt-10 rounded-full">
          <p
            onClick={() => setIsImageLoaded(false)}
            className="bg-transparent border border-zinc-900 text-black px-8 py-3 rounded-full cursor-pointer"
          >
            Generate Another
          </p>
          <a
            href={image}
            download
            className="bg-zinc-900 px-10 sm:px-16 py-3 rounded-full cursor-pointer"
          >
            Download
          </a>
        </div>
      )}
    </motion.form>
  );
};

export default Result;
