import { defineQuery } from "next-sanity";

export const STARTUPS_QUeRY =
  defineQuery(`*[_type == 'startup' && defined(slug.current) && !defined($search) || title match $search || category match $search || author->name]  | order(_createdAt desc){
 _id,
title,
   slug,
   _createdAt,
   author -> {
     _id, name,slug,image,bio
   },
   views,
   descripition,
   category,
   image
}`);

export const STARTUP_ID_QUERY = defineQuery(`
  *[_type == 'startup' && _id == $id][0]{
 _id,
title,
   slug,
   _createdAt,
   author -> {
     _id, name,slug,image,bio
   },
   views,
   descripition,
   category,
   image,
   pitch,
   
}`);
