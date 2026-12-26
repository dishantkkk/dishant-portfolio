"use client";
import Image from "next/image";
import { useState } from "react";
/** The big thumbnail when YouTube has one, the standard one otherwise. */
export default function Thumb({ id }: { id: string }) {
  const [file, setFile] = useState("maxresdefault");
  return <Image src={`https://i.ytimg.com/vi/${id}/${file}.jpg`} onError={() => setFile("hqdefault")} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />;
}
