import { Check, CreditCard, ShoppingBag, WifiOff } from "lucide-react";

// Illustrative UI with sample data, separate from the measured results.
export function PayoutPreview() {
  return (
    <div className="preview payout" aria-hidden="true">
      <div className="dashboard">
        <div className="preview-title">
          <CreditCard />
          Commission overview
        </div>
        <strong>$24,680.00</strong>
        <div className="bars">
          {[24, 33, 31, 45, 39, 61, 50, 68, 64, 80, 72, 96].map((height, i) => (
            <i key={i} style={{ height: height + "%" }} />
          ))}
        </div>
      </div>
      <div className="receipt">
        <Check />
        Payout complete
      </div>
    </div>
  );
}

export function CheckoutPreview() {
  return (
    <div className="preview till" aria-hidden="true">
      <div className="screen">
        <div className="preview-title">
          <ShoppingBag />
          Checkout{" "}
          <span>
            <WifiOff />
            Offline
          </span>
        </div>
        {["House blend", "Cold brew", "Espresso"].map((item, i) => (
          <div className="item" key={item}>
            <i />
            {item}
            <b>{["$16.00", "$5.00", "$3.00"][i]}</b>
          </div>
        ))}
        <div className="total">
          Total <b>$24.00</b>
        </div>
      </div>
    </div>
  );
}
