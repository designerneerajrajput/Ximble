import { useMemo } from "react";
import fedExLogo from "../../../public/images/LSPLogo/fedex.svg";
import selfLogo from "../../../public/images/logoMain.svg";
import dhlLogo from "../../../public/images/LSPLogo/dhl.svg";
import aramexLogo from "../../../public/images/LSPLogo/aramex.svg";
import upsLogo from "../../../public/images/LSPLogo/ups.svg";

const ROW_KEYS = [
  { label: "Partner", key: "network_code", align: "text-start", logo: true },
  { label: "Service", key: "service_name", align: "text-start md:pl-10" },
  { label: "Parcel Type", key: "parcel_type", align: "text-start md:pl-10" },
  {
    label: "Taxable Amount",
    key: "taxable_amount",
    align: "text-end",
    isCurrency: true,
    row_key: "Subtotal (Before GST)",
  },
  { label: "GST", key: "gst_amount", align: "text-end", isCurrency: true, row_key: "GST (18.0%)" },
  {
    label: "Total Amount",
    key: "total_amount",
    align: "text-end",
    isCurrency: true,
    row_key: "Total (Including GST)",
  }
];

const LOGOS = [
  { name: "FED", logoFile: fedExLogo, height: "md:h-6" },
  { name: "DHL", logoFile: dhlLogo, height: "md:h-5" },
  { name: "ARA", logoFile: aramexLogo, height: "md:h-6" },
  { name: "UPS", logoFile: upsLogo, height: "md:h-10" },
  { name: "XIM", logoFile: selfLogo, height: "md:h-10" },
  { name: "ARA_UPS", logoFile: aramexLogo, height: "md:h-6" },
];

export const formatCurrency = (value) =>
  `₹ ${Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)}`;

const RateList = ({
  title = "Rate Card",
  data,
  collapsibleList = false,
}) => {
  const show = Boolean(data && data.length);

  const findRowItem = (item, description) => {
    return item.table_rows.find(row => row.description === description)
  }

  const sortedRates = useMemo(
    () =>
      show ? [...data].sort((a, b) => findRowItem(a, "Total (Including GST)").selling_total - findRowItem(b, "Total (Including GST)").selling_total) : [],
    [data, show]
  );

  return (
    <div
      className={`flex flex-col gap-4 border border-[#004a6982] bg-white p-4 w-full rounded-xl transition-all duration-1500 ease-in-out ${
        show
          ? "opacity-100 translate-y-0"
          : "opacity-0 -translate-y-8 pointer-events-none"
      }`}
    >
      <span className="text-sm md:text-xl text-[#004a69] font-semibold">
        {title}
      </span>
      <div className="flex flex-col w-full">
        <ul className="flex list-none justify-between items-center bg-gray-100 p-2 rounded-sm w-full">
          {ROW_KEYS.map(
            ({ label, align }) => (
              <li
                key={label}
                className={`w-1/5 text-[8px] md:text-lg text-gray-600 ${align} font-semibold`}
              >
                {label}
              </li>
            )
          )}
        </ul>
        <div>
          {sortedRates.length === 0 ? (
            <div className="text-gray-400 p-4 text-center">
              No rates available.
            </div>
          ) : (
            sortedRates.map((item, i) => {
              const rowKey = item.RateId ?? item.QuoteId ?? i;

              return (
                <div
                  key={rowKey}
                  className={`w-full`}
                >
                  <ul
                    onClick={collapsibleList ? toggleRow : undefined}
                    role={collapsibleList ? "button" : undefined}
                    tabIndex={collapsibleList ? 0 : undefined}
                    className={`flex list-none justify-between border-b border-gray-100 py-4 px-2 mt-1 text-xs md:text-sm w-full ${
                      collapsibleList ? "cursor-pointer hover:bg-gray-50" : ""
                    }`}
                    onKeyDown={(e) => {
                      if (
                        collapsibleList &&
                        (e.key === "Enter" || e.key === " ")
                      )
                        toggleRow();
                    }}
                  >
                    {ROW_KEYS.map(({ key, align, isCurrency, logo, row_key }) => (
                      <li
                        key={key}
                        className={`w-1/5 text-[#004a69] text-[8px] md:text-[16px] ${align} font-normal`}
                      >
                        {logo ? (
                          (() => {
                            const partner = LOGOS.find(
                              (partner) => partner.name === item[key]
                            );
                            const ximble = LOGOS.find(
                              (partner) => partner.name === "XIM"
                            );
                            return partner ? (
                              <div className="flex h-6 md:h-10">
                                <img
                                  src={partner.logoFile}
                                  className={partner.height}
                                  alt={partner.name}
                                />
                              </div>
                            ) : (
                              <div className="flex h-6 md:h-10">
                                <img
                                  src={ximble.logoFile}
                                  className={ximble.height}
                                  alt={ximble.name}
                                />
                              </div>
                            );
                          })()
                        ) : isCurrency ? (
                          formatCurrency(findRowItem(item, row_key).selling_total)
                        ) : (
                          item[key]
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default RateList;
