import {
  createContext,
  FC,
  LiHTMLAttributes,
  PropsWithChildren,
  useContext,
  useEffect,
  useRef,
  useState,
  memo,
} from "react";

interface IClickPosition {
  x: number;
  y: number;
}
interface IContextMenuProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setClickPosition: React.Dispatch<React.SetStateAction<IClickPosition>>;
  clickPosition: IClickPosition;
}
const ContextMenu = createContext<IContextMenuProps>({
  isOpen: false,
  setIsOpen: () => false,
  clickPosition: {
    x: 0,
    y: 0,
  },
  setClickPosition: () => false,
});

interface IRootMenuProps extends PropsWithChildren {}
export const RootMenu: FC<IRootMenuProps> = ({ children }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [clickPosition, setClickPosition] = useState<IClickPosition>({
    x: 0,
    y: 0,
  });
  return (
    <ContextMenu.Provider
      value={{ setIsOpen, isOpen, setClickPosition, clickPosition }}
    >
      {children}
    </ContextMenu.Provider>
  );
};
// eslint-disable-next-line react-refresh/only-export-components
export const useContextMenu = () => useContext(ContextMenu);

interface IContextMenuTriggerProps extends PropsWithChildren {}
export const Trigger: FC<IContextMenuTriggerProps> = ({ children }) => {
  const { setClickPosition } = useContextMenu();

  const onContextMenuChange = (
    e: React.MouseEvent<HTMLSpanElement, MouseEvent>
  ) => {
    e.preventDefault();
    setClickPosition({
      x: e.clientX,
      y: e.clientY,
    });
  };
  return <span onContextMenu={onContextMenuChange}>{children}</span>;
};
interface IContextMenuContentProps extends PropsWithChildren {}
export const Content: FC<IContextMenuContentProps> = ({ children }) => {
  const { setIsOpen, clickPosition } = useContextMenu();
  const contextMenuRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    const clickContextMenuHandler = function (e: globalThis.MouseEvent) {
      if (
        contextMenuRef.current &&
        !contextMenuRef.current.contains(e.target as Node)
      )
        setIsOpen(false);
    };
    window.addEventListener("click", clickContextMenuHandler);
    return () => removeEventListener("click", clickContextMenuHandler);
  }, []);

  return (
    <ul
      key={5}
      ref={contextMenuRef}
      className="absolute bg-[#131313] rounded-md shadow-md overflow-hidden "
      style={{
        left: clickPosition.x,
        top: clickPosition.y,
      }}
    >
      {children}
    </ul>
  );
};

interface IContextMenuItemAttributes
  extends PropsWithChildren,
    LiHTMLAttributes<HTMLLIElement> {}
interface IContextMenuItemProps extends IContextMenuItemAttributes {}
export const Item: FC<IContextMenuItemProps> = memo(({ children, ...rest }) => {
  return (
    <li
      {...rest}
      className="py-1 text-sm cursor-pointer hover:bg-blue-600 px-2 text-white "
      tabIndex={0}
    >
      {children}
    </li>
  );
});

interface IContextMenuPartialProps extends PropsWithChildren {}
export const Partial: FC<IContextMenuPartialProps> = ({ children }) => {
  const { isOpen } = useContextMenu();
  return <div>{isOpen && children}</div>;
};
