import Button from "./ui/Button";
import Input from "./ui/Input";

function Contact() {
  return (
    <section className="w-full">
      <div className="mx-auto max-w-7xl spadding vpadding flex flex-col lg:flex-row justify-between">
        <div className="flex flex-col gap-1 items-start bg-primary py-4 px-2 text-white">
            <h2 className="pageheadingfont">Drop your Queries</h2>
            <p className="descriptionfont">Provide us with some details, we will get back as soon as possible</p>
            <form className="flex flex-col gap-2 w-full" action="" method="post">
                <Input name="text" type="text" placeholder="Enter your name"/>
                <Input name="text" type="tel" placeholder="Enter your contact"/>
                <Input name="text" type="text" placeholder="Enter your project details"/>
            </form>
                <Button text="Submit Query  " target="submit"/>

        </div> 
      </div>
    </section>
  );
}

export default Contact;
