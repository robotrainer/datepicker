import { useState } from 'react';

// import DatePicker from '../lkm/DatePicker';
import DatePicker from '../web/DatePicker';

export default function App() {
  const [date, setDate] = useState(null);
  const [openPicker, setOpenPicker] = useState(false);

  const [show1, setShow1] = useState(false);
  const [show2, setShow2] = useState(false);
  const [show3, setShow3] = useState(false);

  const onShow = () => {
    setOpenPicker(true);
  };

  const onClose = () => {
    setOpenPicker(false);
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <p style={{ height: 50 }}>{date && date.toString()}</p>

      <div style={{ display: 'flex' }}>
        <button onClick={() => setShow1((s) => !s)}>Show 1</button>
        <button onClick={() => setShow2((s) => !s)}>Show 2</button>
        <button onClick={() => setShow3((s) => !s)}>Show 3</button>
      </div>

      <div style={{ display: show1 ? 'flex' : 'none', height: 600 }}></div>
      <div style={{ display: show2 ? 'flex' : 'none', height: 600 }}></div>
      <div style={{ display: show3 ? 'flex' : 'none', height: 600 }}></div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: 100,
        }}
      >
        <DatePicker
          onChange={(value) => setDate(value)}
          // label="Дата рождения"
          // value="2024-06-10"
          // value="2023-03-13T23:40:23"
          // value={new Date("2023-03-13T23:40:23")}
          // defaultTime="04:50"
          // calendar={false}
          // time={true}
          // placeholder="Выберете время.."
          // showOuterDays={true}
          // view="years"
          // maxDetail = 'months'
          // isOpen={openPicker}
          // onClose={onClose}
          // showOnClick={false}
          // showOnFocus={false}
          // dateFormat='DD/MM/YYYY'
          // theme="dark"
          // showPopupHeader={false}
          // isTopPopup={true}
          // isRightPopup={true}
          // closeOnCellClick={true}
          // isButton={true}
        />
      </div>
      {/* <button onClick={onShow}>Show picker</button> */}
      <div style={{ display: show1 ? 'flex' : 'none', height: 600 }}></div>
      <div style={{ display: show2 ? 'flex' : 'none', height: 600 }}></div>
      <div style={{ display: show3 ? 'flex' : 'none', height: 600 }}></div>
    </div>
  );
}
