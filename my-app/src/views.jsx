import { html } from "hono/html"

export function root() {
  return (
    <html>

    </html>
  )
}

export const Layout: PC = (props) => {
  return (
    <html>
      <body>
        {props.children}
      </body>
    </html>
  )
}
