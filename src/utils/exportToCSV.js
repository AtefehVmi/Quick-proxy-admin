const exportArrayToCSV = (object, name) => {
	if (!object || object.length === 0) return;

	const headers = Object.keys(object[0]);
	const rows = object.map((order) =>
		headers
			.map(
				(header) => `"${(order[header] ?? "").toString().replace(/"/g, '""')}"`
			)
			.join(",")
	);

	const csvContent = [headers.join(","), ...rows].join("\n");
	const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
	const url = URL.createObjectURL(blob);

	const link = document.createElement("a");
	link.href = url;
	link.setAttribute("download", `${name}.csv`);
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
};

export default exportArrayToCSV;
