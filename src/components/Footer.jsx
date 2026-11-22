import contentData from '../CONTENT_DATA.json';

function Footer() {
  const { personal } = contentData;

  return (
    <footer className="wrap pb-10">
      <div className="border-t border-silver-lo pt-6 text-fine text-text-2">
        <p className="m-0">© {new Date().getFullYear()} {personal.name}, {personal.location}</p>
      </div>
    </footer>
  );
}

export default Footer;
