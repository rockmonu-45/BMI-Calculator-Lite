import { useState } from "react";

export default function BMICalculator() {
    const [height, setHeight] = useState("");
    const [weight, setWeight] = useState("");
    const [bmi, setBmi] = useState(null);
    const [category, setCategory] = useState("");

    // Calculate BMI using formula: weight(kg) / height(m)²
    function calculateBMI() {
        const h = parseFloat(height) / 100; // convert cm to meters
        const w = parseFloat(weight);

        if (!h || !w || h <= 0 || w <= 0) {
            alert("Please enter valid height and weight.");
            return;
        }

        const result = w / (h * h);
        setBmi(result.toFixed(1));
        setCategory(getCategory(result));
    }

    // Return category based on BMI value
    function getCategory(bmi) {
        if (bmi < 18.5) return "Underweight";
        if (bmi < 25) return "Normal";
        if (bmi < 30) return "Overweight";
        return "Obese";
    }

    // Return Tailwind text color class based on category
    function getCategoryColor(cat) {
        if (cat === "Underweight") return "text-blue-500";
        if (cat === "Normal") return "text-green-500";
        if (cat === "Overweight") return "text-yellow-500";
        if (cat === "Obese") return "text-red-500";
        return "";
    }

    // Return Tailwind background + border for result box
    function getCategoryBg(cat) {
        if (cat === "Underweight") return "bg-blue-50 border-blue-200";
        if (cat === "Normal") return "bg-green-50 border-green-200";
        if (cat === "Overweight") return "bg-yellow-50 border-yellow-200";
        if (cat === "Obese") return "bg-red-50 border-red-200";
        return "";
    }

    // Reset all values back to empty
    function reset() {
        setHeight("");
        setWeight("");
        setBmi(null);
        setCategory("");
    }

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-md p-8 w-full max-w-sm">

                {/* Title */}
                <h1 className="text-3xl font-bold text-center text-gray-800 mb-1">
                    BMI Calculator
                </h1>
                <p className="text-center text-gray-400 text-sm mb-8">
                    Enter your height and weight to get your BMI
                </p>

                {/* Height Input */}
                <div className="mb-4">
                    <label className="block text-gray-600 font-medium mb-2">
                        Height (cm)
                    </label>
                    <input
                        type="number"
                        placeholder="e.g. 170"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* Weight Input */}
                <div className="mb-6">
                    <label className="block text-gray-600 font-medium mb-2">
                        Weight (kg)
                    </label>
                    <input
                        type="number"
                        placeholder="e.g. 70"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* Calculate Button */}
                <button
                    onClick={calculateBMI}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-xl transition duration-200 mb-3"
                >
                    Calculate BMI
                </button>

                {/* Reset Button — only shows after result */}
                {bmi && (
                    <button
                        onClick={reset}
                        className="w-full bg-gray-100 hover:bg-gray-200 text-gray-600 font-medium py-3 rounded-xl transition duration-200 mb-6"
                    >
                        Reset
                    </button>
                )}

                {/* Result Box — only shows after calculation */}
                {bmi && (
                    <div className={`border rounded-xl p-5 text-center mb-6 ${getCategoryBg(category)}`}>
                        <p className="text-gray-500 text-sm mb-1">Your BMI</p>
                        <p className={`text-5xl font-bold mb-2 ${getCategoryColor(category)}`}>
                            {bmi}
                        </p>
                        <p className={`text-lg font-semibold ${getCategoryColor(category)}`}>
                            {category}
                        </p>
                    </div>
                )}

                {/* BMI Range Reference Table */}
                <div className="border border-gray-200 rounded-xl overflow-hidden">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="text-left px-4 py-2 text-gray-500 font-medium">Category</th>
                                <th className="text-right px-4 py-2 text-gray-500 font-medium">BMI Range</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-t border-gray-100">
                                <td className="px-4 py-2 text-blue-500 font-medium">Underweight</td>
                                <td className="px-4 py-2 text-right text-gray-600">Below 18.5</td>
                            </tr>
                            <tr className="border-t border-gray-100">
                                <td className="px-4 py-2 text-green-500 font-medium">Normal</td>
                                <td className="px-4 py-2 text-right text-gray-600">18.5 – 24.9</td>
                            </tr>
                            <tr className="border-t border-gray-100">
                                <td className="px-4 py-2 text-yellow-500 font-medium">Overweight</td>
                                <td className="px-4 py-2 text-right text-gray-600">25 – 29.9</td>
                            </tr>
                            <tr className="border-t border-gray-100">
                                <td className="px-4 py-2 text-red-500 font-medium">Obese</td>
                                <td className="px-4 py-2 text-right text-gray-600">30 and above</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    );
}