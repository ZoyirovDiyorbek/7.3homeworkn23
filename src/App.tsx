import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

import {
  MailIcon,
  SearchIcon,
} from "lucide-react";

import { Typography } from "@/components/ui/typography";
import { Button } from "./components/ui/button";


function App() {

  return (
    <>
      <div className="container my-8">

        <div className="bg-white p-6 my-8">
          <InputGroup className="w-2xs">
            <InputGroupInput placeholder="Search..." />
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
          </InputGroup>
        </div>

        <div className="bg-white p-6 my-8">
          <InputGroup className="w-2xl mb-6">
            <InputGroupInput placeholder="Infor@gmail.com" />
            <InputGroupAddon>
              <MailIcon />
            </InputGroupAddon>
          </InputGroup>

          <label>Email</label>
          <InputGroup className="w-3xl">
            <InputGroupInput placeholder="Infor@gmail.com" />
            <InputGroupAddon>
              <MailIcon />
            </InputGroupAddon>
          </InputGroup>
        </div>

        <div className="bg-white p-10 space-y-6">

          <Typography variant="h1">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit
          </Typography>

          <Typography variant="h2">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit
          </Typography>

          <Typography variant="h3">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit
          </Typography>

          <Typography variant="h4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit
          </Typography>

          <Typography variant="h5">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit
          </Typography>


          <Typography variant="body1">
            Body 1 text example lorem ipsum dolor sit amet
          </Typography>

          <Typography variant="body2">
            Body 1 text example lorem ipsum dolor sit amet
          </Typography>

          <Typography variant="caption">
            Caption text goes here
          </Typography>

          <Typography variant="link">
            This is a link style
          </Typography>

        </div>

        <div className="flex items-center mt-10 gap-11">
          <Button className="w-[414px] h-14 text-[14px] font-extrabold" >LOGIN</Button>

          <Button className="flex items-center gap-8 w-[209px] h-12">
            Create new event
          </Button>

          <Button className="text-[14px] w-19 h-10 font-semibold"> Month</Button>
        </div>
      </div>
    </>
  )
}

export default App
