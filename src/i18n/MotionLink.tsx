"use client";

import { motion } from "motion/react";
import { Link } from "./navigation";

/** `motion.a` equivalent for internal links: animates like motion.a and keeps the current language. */
export const MotionLink = motion.create(Link);
