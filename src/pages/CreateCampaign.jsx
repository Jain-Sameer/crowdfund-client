import { useState , useEffect} from "react";
import { useNavigate } from "react-router-dom";
import { ethers } from "ethers";

import { useStateContext } from "../context";
import { CustomButton, FormField, Loader } from "../components";
import { checkIfImage } from "../utils";
import { useToast } from "@/hooks/use-toast";

const CreateCampaign = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const { createCampaign, connect  , address} = useStateContext();
  const [form, setForm] = useState({
    name: "",
    title: "",
    description: "",
    target: "",
    deadline: "",
    image: "",
    category: "",
  });
  useEffect(() => {
    connect();
  }, []);
  const { toast } = useToast();

  const handleFormFieldChange = (fieldName, e) => {
    setForm({ ...form, [fieldName]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    checkIfImage(form.image, async (exists) => {
      if (exists) {
        setIsLoading(true);
        try {
          await createCampaign({
            ...form,
            target: ethers.utils.parseUnits(form.target, 18),
          });
        } catch (error) {
          console.log(error);
        } finally {
          setIsLoading(false);
        }
        navigate("/home");
      } else {
        toast({
          title: "That image did not load",
          description: "Use a direct link to an image file",
        });
        setForm({ ...form, image: "" });
      }
    });
  };

  return (
    <div className="mx-auto max-w-3xl">
      {isLoading && <Loader />}
      <h1 className="text-2xl font-medium">Start a campaign</h1>

      <form
        onSubmit={handleSubmit}
        className="mt-6 flex flex-col gap-6 rounded-2xl border bg-card p-5 sm:p-8"
      >
        <div className="grid gap-6 sm:grid-cols-2">
          <FormField
            labelName="Your wallet"
            placeholder="Connect your wallet"
            inputType="text"
            value={address ?? ""}
            handleChange={(e) => handleFormFieldChange("name", e)}
            locked
          />
          <FormField
            labelName="Campaign title"
            placeholder="Clean water for our village"
            inputType="text"
            value={form.title}
            handleChange={(e) => handleFormFieldChange("title", e)}
          />
        </div>

        <FormField
          labelName="Story"
          placeholder="What the money is for and who it helps"
          isTextArea
          value={form.description}
          handleChange={(e) => handleFormFieldChange("description", e)}
        />

        <div className="grid gap-6 sm:grid-cols-2">
          <FormField
            labelName="Goal in ETH"
            placeholder="0.5"
            inputType="text"
            value={form.target}
            handleChange={(e) => handleFormFieldChange("target", e)}
          />
          <FormField
            labelName="End date"
            inputType="date"
            value={form.deadline}
            handleChange={(e) => handleFormFieldChange("deadline", e)}
          />
          <FormField
            labelName="Category"
            placeholder="Choose one"
            isSelect
            options={["Charity", "Project"]}
            value={form.category}
            handleChange={(e) => handleFormFieldChange("category", e)}
          />
          <FormField
            labelName="Image link"
            placeholder="https://"
            inputType="url"
            value={form.image}
            handleChange={(e) => handleFormFieldChange("image", e)}
          />
        </div>

        <div className="flex justify-end border-t pt-6">
          <CustomButton btnType="submit" title="Submit campaign" styles="h-11 px-5 text-base" />
        </div>
      </form>
    </div>
  );
};

export default CreateCampaign;
