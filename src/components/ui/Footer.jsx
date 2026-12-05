
import React from "react";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-6">

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">

          {/* Copyright */}
          <p className="text-sm text-slate-400">
            &copy; {new Date().getFullYear()}{" "}
            <span className="text-cyan-400 font-semibold">
              TanStack Query
            </span>
            . All rights reserved.
          </p>

          {/* Footer Navigation */}
          <div className="flex items-center gap-5 text-sm">
            <Link
              to="/"
              className="text-slate-400 hover:text-cyan-400 transition-colors"
            >
              Home
            </Link>

            <Link
              to="/trad"
              className="text-slate-400 hover:text-cyan-400 transition-colors"
            >
              Traditional Fetch
            </Link>

            <Link
              to="/rq"
              className="text-slate-400 hover:text-cyan-400 transition-colors"
            >
              TanStack Query
            </Link>
          </div>

          {/* Status */}
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400"></span>
            <span className="text-xs text-slate-500">
              Built for Learning
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;