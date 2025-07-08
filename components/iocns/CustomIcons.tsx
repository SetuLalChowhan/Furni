interface Icons {
  className?: string;
}

export const AvatarIcon = ({ className }: Icons) => {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="33"
      height="34"
      viewBox="0 0 33 34"
      fill="none"
    >
      <path
        d="M23.4722 12.2361C23.4722 8.47751 20.4252 5.43056 16.6666 5.43056C12.908 5.43056 9.86108 8.47751 9.86108 12.2361C9.86108 15.9947 12.908 19.0417 16.6666 19.0417C20.4252 19.0417 23.4722 15.9947 23.4722 12.2361Z"
        stroke="#1F1F1F"
        strokeWidth="2.04167"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26.1944 28.5694C26.1944 23.3074 21.9286 19.0417 16.6666 19.0417C11.4045 19.0417 7.13879 23.3074 7.13879 28.5694"
        stroke="#1F1F1F"
        strokeWidth="2.04167"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const CartIcons = ({ className }: Icons) => {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M8.50221 16L5.5002 2.00006L1.99786 2"
        stroke="#1F1F1F"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M10.5037 22C11.3327 22 12.0047 21.3284 12.0047 20.5C12.0047 19.6716 11.3327 19 10.5037 19C9.67474 19 9.00272 19.6716 9.00272 20.5C9.00272 21.3284 9.67474 22 10.5037 22Z"
        stroke="#1F1F1F"
        stroke-width="1.5"
      />
      <path
        d="M17.5086 22C18.3376 22 19.0096 21.3284 19.0096 20.5C19.0096 19.6716 18.3376 19 17.5086 19C16.6796 19 16.0076 19.6716 16.0076 20.5C16.0076 21.3284 16.6796 22 17.5086 22Z"
        stroke="#1F1F1F"
        stroke-width="1.5"
      />
      <path
        d="M6.51432 6.50781H21.9922C21.9975 6.50781 22.0019 6.51177 22.0022 6.5171C22.0022 11.1591 20.7233 16.1351 15.5263 16.0076H9.59003C8.58191 15.949 6.50958 16.5678 6.50958 18.9967H17.3136"
        stroke="#1F1F1F"
        stroke-width="1.5"
      />
    </svg>
  );
};
