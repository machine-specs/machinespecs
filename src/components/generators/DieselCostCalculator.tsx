"use client";

import React, { useState } from "react";
import { Fuel, Clock, Calendar } from "lucide-react";

interface DieselCostCalculatorProps {
  modelName: string;
  fuelConsumption100Lph?: number;
  fuelConsumption75Lph?: number;
  fuelConsumption50Lph?: number;
  fuelTankCapacityLiters?: number;
  primeKw?: number;
}

export function DieselCostCalculator({
  modelName,
  fuelConsumption100Lph = 14.5,
  fuelConsumption75Lph = 11.2,
  fuelConsumption50Lph = 8.1,
  fuelTankCapacityLiters = 150,
  primeKw = 50,
}: DieselCostCalculatorProps) {
  const [dieselPricePerLiter, setDieselPricePerLiter] = useState<number>(90);
  const [dailyHours, setDailyHours] = useState<number>(6);
  const [daysPerMonth, setDaysPerMonth] = useState<number>(26);
  const [selectedLoad, setSelectedLoad] = useState<"50" | "75" | "100">("75");

  // Determine LPH for chosen load
  const activeLph =
    selectedLoad === "100"
      ? fuelConsumption100Lph
      : selectedLoad === "75"
      ? fuelConsumption75Lph
      : fuelConsumption50Lph;

  const costPerHour = activeLph * dieselPricePerLiter;
  const dailyFuelLiters = activeLph * dailyHours;
  const dailyCost = dailyFuelLiters * dieselPricePerLiter;
  const monthlyCost = dailyCost * daysPerMonth;
  const annualCost = monthlyCost * 12;

  const tankAutonomyHours = fuelTankCapacityLiters
    ? (fuelTankCapacityLiters / activeLph).toFixed(1)
    : "N/A";

  // Estimated unit generated (kWh) per hour at load
  const actualKwDelivered = (primeKw * (Number(selectedLoad) / 100));
  const costPerKwh = actualKwDelivered > 0 ? (costPerHour / actualKwDelivered).toFixed(2) : "N/A";

  return (
    <div className="bg-white border border-neutral-300 overflow-hidden font-sans">
      {/* Header */}
      <div className="bg-neutral-900 text-white px-5 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-neutral-800">
        <div className="flex items-center gap-2">
          <Fuel className="w-5 h-5 text-neutral-300" />
          <h3 className="font-bold text-sm uppercase tracking-wider font-mono text-white">
            Diesel Fuel OPEX & Operating Cost Estimation
          </h3>
        </div>
        <div className="font-mono text-xs text-neutral-300 bg-neutral-800 px-2.5 py-1 border border-neutral-700">
          {activeLph} L/hr @ {selectedLoad}% Load
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Input Parameters Controls */}
        <div className="lg:col-span-6 space-y-4">
          {/* Load Selection */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 font-mono mb-2">
              Operating Load Factor
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { key: "50", label: "50% Load", lph: fuelConsumption50Lph },
                { key: "75", label: "75% (Prime)", lph: fuelConsumption75Lph },
                { key: "100", label: "100% Load", lph: fuelConsumption100Lph },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setSelectedLoad(item.key as "50" | "75" | "100")}
                  className={`p-2.5 border text-center transition-none font-mono ${
                    selectedLoad === item.key
                      ? "bg-neutral-900 text-white font-bold border-neutral-900"
                      : "bg-neutral-50 text-neutral-800 border-neutral-300 hover:bg-neutral-100"
                  }`}
                >
                  <div className="text-sm font-semibold">{item.label}</div>
                  <div className="text-xs opacity-80 mt-0.5">{item.lph} L/h</div>
                </button>
              ))}
            </div>
          </div>

          {/* Diesel Fuel Price Slider & Input */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-600 font-mono">
                Diesel Price (₹ / Liter)
              </label>
              <div className="flex items-center gap-1">
                {[88, 90, 94].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setDieselPricePerLiter(preset)}
                    className="text-xs px-2 py-0.5 bg-neutral-100 text-neutral-700 hover:text-black border border-neutral-300 font-mono font-medium"
                  >
                    ₹{preset}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={75}
                max={120}
                step={0.5}
                value={dieselPricePerLiter}
                onChange={(e) => setDieselPricePerLiter(parseFloat(e.target.value))}
                className="w-full accent-neutral-900 h-2 bg-neutral-200 cursor-pointer"
              />
              <div className="w-20 px-2 py-1.5 bg-neutral-100 border border-neutral-300 text-center text-sm font-mono font-bold text-neutral-900">
                ₹{dieselPricePerLiter}
              </div>
            </div>
          </div>

          {/* Daily Operating Hours */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-600 font-mono flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-neutral-600" />
                Daily Running Hours
              </label>
              <span className="text-sm text-neutral-600 font-mono">{dailyHours} Hours / Day</span>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={1}
                max={24}
                value={dailyHours}
                onChange={(e) => setDailyHours(parseInt(e.target.value))}
                className="w-full accent-neutral-900 h-2 bg-neutral-200 cursor-pointer"
              />
              <div className="w-20 px-2 py-1.5 bg-neutral-100 border border-neutral-300 text-center text-sm font-mono font-bold text-neutral-900">
                {dailyHours}h
              </div>
            </div>
          </div>

          {/* Monthly Operational Days */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 font-mono mb-1.5 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-neutral-600" />
              Monthly Working Days
            </label>
            <div className="flex gap-2">
              {[22, 26, 30].map((days) => (
                <button
                  key={days}
                  type="button"
                  onClick={() => setDaysPerMonth(days)}
                  className={`flex-1 py-2 px-3 text-sm font-mono border transition-none ${
                    daysPerMonth === days
                      ? "bg-neutral-900 text-white font-bold border-neutral-900"
                      : "bg-neutral-50 text-neutral-800 border-neutral-300 hover:bg-neutral-100"
                  }`}
                >
                  {days} Days {days === 26 ? "(Factory)" : days === 30 ? "(Continuous)" : "(General)"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Calculated Financial Outputs */}
        <div className="lg:col-span-6 bg-neutral-50 p-5 border border-neutral-300 flex flex-col justify-between space-y-4">
          <div>
            <div className="text-xs font-bold text-neutral-600 uppercase tracking-wider font-mono mb-3">
              Projected Operating Expenditure
            </div>

            <div className="grid grid-cols-2 gap-3 mb-3 font-mono">
              <div className="p-3 bg-white border border-neutral-200">
                <div className="text-xs text-neutral-500 uppercase">Hourly Fuel Cost</div>
                <div className="text-xl font-bold text-neutral-900 mt-1">
                  ₹{Math.round(costPerHour).toLocaleString("en-IN")}
                </div>
                <div className="text-xs text-neutral-500 mt-0.5">
                  {activeLph} Liters / hr
                </div>
              </div>

              <div className="p-3 bg-white border border-neutral-200">
                <div className="text-xs text-neutral-500 uppercase">Daily Fuel Outlay</div>
                <div className="text-xl font-bold text-neutral-900 mt-1">
                  ₹{Math.round(dailyCost).toLocaleString("en-IN")}
                </div>
                <div className="text-xs text-neutral-500 mt-0.5">
                  {dailyFuelLiters.toFixed(1)} L / day
                </div>
              </div>

              <div className="p-3 bg-white border border-neutral-200">
                <div className="text-xs text-neutral-500 uppercase">Monthly Fuel Cost</div>
                <div className="text-2xl font-bold text-neutral-900 mt-1">
                  ₹{Math.round(monthlyCost).toLocaleString("en-IN")}
                </div>
                <div className="text-xs text-neutral-500 mt-0.5">
                  {Math.round(dailyFuelLiters * daysPerMonth).toLocaleString("en-IN")} Liters/mo
                </div>
              </div>

              <div className="p-3 bg-white border border-neutral-200">
                <div className="text-xs text-neutral-500 uppercase">Annual Fuel Budget</div>
                <div className="text-2xl font-bold text-neutral-900 mt-1">
                  ₹{(annualCost / 100000).toFixed(2)} Lakhs
                </div>
                <div className="text-xs text-neutral-500 mt-0.5">
                  ₹{Math.round(annualCost).toLocaleString("en-IN")} / year
                </div>
              </div>
            </div>
          </div>

          {/* Autonomy & Electricity Unit Cost */}
          <div className="pt-3 border-t border-neutral-200 grid grid-cols-2 gap-3 text-sm font-mono">
            <div>
              <span className="text-neutral-500 text-xs uppercase block font-sans">Tank Autonomy:</span>
              <span className="font-bold text-neutral-900 text-base">
                ~{tankAutonomyHours} Hours
              </span>
              <span className="text-xs text-neutral-500 block">({fuelTankCapacityLiters}L Tank)</span>
            </div>

            <div>
              <span className="text-neutral-500 text-xs uppercase block font-sans">Power Cost per Unit:</span>
              <span className="font-bold text-neutral-900 text-base">
                ₹{costPerKwh} / kWh
              </span>
              <span className="text-xs text-neutral-500 block">(@ 0.8 PF Prime)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
