import {
  FaGithub,
  FaLinkedin,
  FaHeart,
} from "react-icons/fa";

function Footer() {
  return (
    <footer
      className="
      mt-20
      border-t
      border-slate-700
      bg-slate-900/80
      backdrop-blur-lg
      py-8
      px-6
      "
    >
      <div
        className="
        max-w-7xl
        mx-auto
        flex
        flex-col
        md:flex-row
        items-center
        justify-between
        gap-6
        "
      >
        {/* Left Side */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-bold">
           Quiz <span className="text-blue-700"> Master</span>
          </h3>

          <p className="text-slate-400 mt-2">
            Made with{" "}
            <FaHeart className="inline text-red-500" />{" "}
            using React & Tailwind CSS
          </p>
        </div>

        {/* Social Links */}
        <div className="flex gap-5 text-2xl">
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="
            hover:text-cyan-400
            hover:scale-110
            transition-all
            duration-300
            "
          >
            <FaGithub />
          </a>

          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="
            hover:text-cyan-400
            hover:scale-110
            transition-all
            duration-300
            "
          >
            <FaLinkedin />
          </a>
        </div>
      </div>

      <div
        className="
        text-center
        text-slate-500
        mt-8
        text-sm
        "
      >
        © {new Date().getFullYear()} Devjit Mondal. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;