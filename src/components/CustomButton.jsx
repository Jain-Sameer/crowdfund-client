import { Button } from "./ui/button";

const CustomButton = ({ btnType, title, handleClick, styles, variant, icon: Icon }) => (
  <Button type={btnType} variant={variant} className={styles} onClick={handleClick}>
    {Icon && <Icon strokeWidth={1.5} aria-hidden="true" />}
    {title}
  </Button>
);

export default CustomButton;
