import Image from "next/image";
import React from "react";
import logo from "@/public/assets/images/logo-black.png";
import Link from "next/link";
import {
  website_home,
  website_login,
  Website_register,
} from "@/Route/Websiteroutepage";
import { CiLocationOn } from "react-icons/ci";
import { MdOutlineLocalPhone } from "react-icons/md";
import { MdOutlineMailOutline } from "react-icons/md";
import { AiOutlineInstagram } from "react-icons/ai";
import { TiSocialFacebook } from "react-icons/ti";
import { IoLogoWhatsapp } from "react-icons/io5";
import { FiYoutube } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t">
      <div className="grid lg:grid-cols-5 md:grid-cols-2 grid-cols-1 gap-10 py-10 lg:px-32 px-4">
        <div className="lg:col-span-1 md:col-span-2 col-span-1">
          <Image
            src={logo}
            width={383}
            height={146}
            alt="logo"
            className="w-36 mb-2"
          />
          <p className="text-gray-500 text-sm">
            E-store is your trusted destination for quality and convenience.
            From fashion to essentials,we bring everything you need right to
            your doorstep.Shop smart, live better — only at E-store.
          </p>
        </div>
        <div>
          <h4 className="text-xl font-bold uppercase mb-5"> Categories</h4>
          <ul>
            <li className="mb-2 text-gray-500">
              <Link href={""}>T-shirt</Link>
            </li>
            <li className="mb-2 text-gray-500">
              <Link href={""}>Hodies</Link>
            </li>
            <li className="mb-2 text-gray-500">
              <Link href={""}>Oversized</Link>
            </li>
            <li className="mb-2 text-gray-500">
              <Link href={""}>Full Sleeves</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-xl font-bold uppercase mb-5">Pages</h4>
          <ul>
            <li className="mb-2 text-gray-500">
              <Link href={website_home}>Home</Link>
            </li>
            <li className="mb-2 text-gray-500">
              <Link href={website_home}>About</Link>
            </li>
            <li className="mb-2 text-gray-500">
              <Link href={website_login}>Login</Link>
            </li>
            <li className="mb-2 text-gray-500">
              <Link href={Website_register}>Register</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-xl font-bold uppercase mb-5">Help center</h4>
          <ul>
            <li className="mb-2 text-gray-500">
              <Link href={Website_register}>Regiter</Link>
            </li>
            <li className="mb-2 text-gray-500">
              <Link href={website_login}>Login</Link>
            </li>
            <li className="mb-2 text-gray-500">
              <Link href={website_home}>Terms & Condition</Link>
            </li>
            <li className="mb-2 text-gray-500">
              <Link href={Website_register}>Privacy Policy</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-xl font-bold uppercase mb-5">Contact Us</h4>
          <ul>
            <li className="mb-2 text-gray-500">
              <Link href={Website_register}>Mudassirtahir14@Gmail.com</Link>
            </li>
            <li className="mb-2 text-gray-500">
              <Link href={website_login}>Login</Link>
            </li>
            <li className="mb-2 text-gray-500">
              <Link href={website_home}>Terms & Condition</Link>
            </li>
            <li className="mb-2 text-gray-500">
              <Link href={Website_register}>Privacy Policy</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-xl font-bold uppercase mb-5">Contact Us</h4>
          <ul>
            <li className="mb-2 text-gray-500 flex gap-2">
              <CiLocationOn />
            </li>
            <span>+92 0300 71737388</span>
            <li className="mb-2 text-gray-500 flex gap-2">
              <MdOutlineLocalPhone />
            </li>
            <span>Lahore Johar Town</span>
            <li className="mb-2 text-gray-500 flex gap-2">
              <MdOutlineMailOutline />
            </li>
            <span>Mudassirtahir14@gmail.com</span>
          </ul>
          <div className="flex gap-5">
            <Link href="" className="text-primary" size={25}>
              <AiOutlineInstagram />
            </Link>
            <Link href="" className="text-primary" size={25}>
              <TiSocialFacebook />
            </Link>
            <Link href="" className="text-primary" size={25}>
              <IoLogoWhatsapp />
            </Link>
            <Link href="" className="text-primary" size={25}>
              <FiYoutube />
            </Link>
          </div>
        </div>
      </div>
      <div className="py-5 items-center flex justify-center bg-gray-50">
        <p className="text- center ">© 2024 Estore. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
