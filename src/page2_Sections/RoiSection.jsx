import React from "react";
import Title2 from "../components/Title2";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Business-As-Usual (BAU)", value: 2.5, fill: "#93c5fd" },
  { name: "DATAGETS Personalization", value: 5, fill: "#3b82f6" },
];

const RoiSection = () => {
  return (
    <section className="mt-20 bg-gray-50 py-10">
      <div>
        <Title2
          text="Real ROI."
          subtext="Real Fast."
          desc="With DATAGETS, see tangible lift across your most critical KPIs, within just 2 weeks!"
        />
      </div>

      <div className="relative z-10 w-full mx-auto max-w-3xl bg-white rounded-2xl shadow-lg p-8">
        <div className="text-center mb-2">
          <h4 className="font-semibold text-blue-900 text-lg sm:text-xl">
            Conversion Rate Lift
          </h4>
          <p className="text-blue-900 text-xs sm:text-sm mt-1">
            Business-As-Usual (BAU) vs DATAGETS Personalization
          </p>
        </div>

        {/* Chart */}
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis hide />
              <Tooltip />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                <LabelList
                  dataKey="value"
                  position="inside"
                  formatter={(val) => `${val}%`}
                  style={{ fill: "white", fontWeight: "bold", fontSize: "12px" }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="text-center mt-4">
          <h4 className="text-blue-900 font-semibold text-base sm:text-lg">
            Real-time Reporting
          </h4>
          <p className="text-blue-900 mt-1 text-sm sm:text-base">
            100% transparent metrics—no guesswork.
          </p>
          <p className="text-blue-900 text-sm sm:text-base">
            Shown instantly via custom dashboards.
          </p>
        </div>
      </div>
    </section>
  );
};

export default RoiSection;
